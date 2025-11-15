#!/usr/bin/env python3
"""
Standalone script to train the pneumonia detection model.
This can be run directly without Jupyter notebook.

Usage:
    python train_model.py --epochs 25 --batch_size 32 --model resnet50
"""

import os
import sys
import argparse
import json
from pathlib import Path
import numpy as np
import warnings
warnings.filterwarnings('ignore')

# Check if TensorFlow is available
try:
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras.models import Sequential
    from tensorflow.keras.layers import Dense, Dropout, GlobalAveragePooling2D
    from tensorflow.keras.preprocessing.image import ImageDataGenerator
    from tensorflow.keras.applications import ResNet50, VGG16, EfficientNetB0
    from tensorflow.keras.optimizers import Adam
    from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
    print(f"✓ TensorFlow {tf.__version__} loaded successfully")
except ImportError as e:
    print(f"❌ Error: TensorFlow not installed properly")
    print(f"   Please run: pip install tensorflow keras")
    sys.exit(1)

from sklearn.metrics import classification_report, confusion_matrix


def parse_args():
    """Parse command line arguments."""
    parser = argparse.ArgumentParser(description='Train pneumonia detection model')
    parser.add_argument('--data_dir', type=str, default='./chest_xray',
                      help='Path to dataset directory')
    parser.add_argument('--output_dir', type=str, default='.',
                      help='Path to save model and results')
    parser.add_argument('--model', type=str, default='resnet50',
                      choices=['resnet50', 'vgg16', 'efficientnetb0'],
                      help='Base model architecture')
    parser.add_argument('--epochs', type=int, default=25,
                      help='Number of training epochs')
    parser.add_argument('--batch_size', type=int, default=32,
                      help='Batch size for training')
    parser.add_argument('--img_size', type=int, default=224,
                      help='Image size (will be resized to img_size x img_size)')
    parser.add_argument('--learning_rate', type=float, default=0.0001,
                      help='Learning rate for optimizer')
    parser.add_argument('--patience', type=int, default=5,
                      help='Early stopping patience')
    return parser.parse_args()


def create_model(model_name, img_size, learning_rate):
    """Create and compile the model."""
    print(f"\n🏗️ Building model with {model_name.upper()}...")
    
    # Load pre-trained base model
    if model_name.lower() == 'resnet50':
        base_model = ResNet50(
            include_top=False,
            weights='imagenet',
            input_shape=(img_size, img_size, 3)
        )
    elif model_name.lower() == 'vgg16':
        base_model = VGG16(
            include_top=False,
            weights='imagenet',
            input_shape=(img_size, img_size, 3)
        )
    elif model_name.lower() == 'efficientnetb0':
        base_model = EfficientNetB0(
            include_top=False,
            weights='imagenet',
            input_shape=(img_size, img_size, 3)
        )
    else:
        raise ValueError(f"Unknown model: {model_name}")
    
    # Freeze base model
    base_model.trainable = False
    
    # Build complete model
    model = Sequential([
        base_model,
        GlobalAveragePooling2D(),
        Dense(256, activation='relu'),
        Dropout(0.5),
        Dense(128, activation='relu'),
        Dropout(0.3),
        Dense(1, activation='sigmoid')
    ])
    
    # Compile
    model.compile(
        optimizer=Adam(learning_rate=learning_rate),
        loss='binary_crossentropy',
        metrics=['accuracy',
                tf.keras.metrics.Precision(name='precision'),
                tf.keras.metrics.Recall(name='recall'),
                tf.keras.metrics.AUC(name='auc')]
    )
    
    return model


def prepare_data(data_dir, batch_size, img_size):
    """Prepare data generators."""
    print("\n📊 Preparing data generators...")
    
    train_dir = Path(data_dir) / 'train'
    test_dir = Path(data_dir) / 'test'
    
    if not train_dir.exists() or not test_dir.exists():
        raise FileNotFoundError(f"Dataset not found at {data_dir}")
    
    # Training data generator WITH augmentation
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=15,
        width_shift_range=0.1,
        height_shift_range=0.1,
        shear_range=0.1,
        zoom_range=0.1,
        horizontal_flip=True,
        fill_mode='nearest'
    )
    
    # Test data generator WITHOUT augmentation
    test_datagen = ImageDataGenerator(rescale=1./255)
    
    # Create generators
    train_generator = train_datagen.flow_from_directory(
        train_dir,
        target_size=(img_size, img_size),
        batch_size=batch_size,
        class_mode='binary',
        shuffle=True,
        seed=42
    )
    
    val_generator = test_datagen.flow_from_directory(
        test_dir,
        target_size=(img_size, img_size),
        batch_size=batch_size,
        class_mode='binary',
        shuffle=False
    )
    
    # Calculate class weights
    class_counts = {}
    for class_name in train_generator.class_indices.keys():
        class_path = train_dir / class_name
        class_counts[class_name] = len(list(class_path.glob('*.jpeg')))
    
    total = sum(class_counts.values())
    class_weights = {}
    for idx, (class_name, count) in enumerate(class_counts.items()):
        class_weights[idx] = (1 / count) * (total / 2.0)
    
    print(f"✓ Training samples: {train_generator.samples}")
    print(f"✓ Validation samples: {val_generator.samples}")
    print(f"✓ Class weights: {class_weights}")
    
    return train_generator, val_generator, class_weights


def train_model(model, train_gen, val_gen, class_weights, args):
    """Train the model."""
    print("\n" + "="*70)
    print("🚀 STARTING TRAINING")
    print("="*70)
    
    output_dir = Path(args.output_dir)
    output_dir.mkdir(exist_ok=True)
    
    # Setup callbacks
    callbacks = [
        ModelCheckpoint(
            str(output_dir / 'pneumonia_model_best.h5'),
            monitor='val_accuracy',
            mode='max',
            save_best_only=True,
            verbose=1
        ),
        EarlyStopping(
            monitor='val_loss',
            patience=args.patience,
            restore_best_weights=True,
            verbose=1
        ),
        ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=3,
            min_lr=1e-7,
            verbose=1
        )
    ]
    
    # Train
    history = model.fit(
        train_gen,
        epochs=args.epochs,
        validation_data=val_gen,
        callbacks=callbacks,
        class_weight=class_weights,
        verbose=1
    )
    
    print("\n" + "="*70)
    print("✓ TRAINING COMPLETED")
    print("="*70)
    
    # Save final model
    model.save(str(output_dir / 'pneumonia_model.h5'))
    print(f"\n✓ Model saved to {output_dir / 'pneumonia_model.h5'}")
    
    # Save training history
    history_dict = {k: [float(v) for v in values] 
                   for k, values in history.history.items()}
    with open(output_dir / 'training_history.json', 'w') as f:
        json.dump(history_dict, f, indent=2)
    print(f"✓ Training history saved to {output_dir / 'training_history.json'}")
    
    return history


def evaluate_model(model, val_gen, args):
    """Evaluate the model on test set."""
    print("\n🔍 Evaluating model...")
    
    val_gen.reset()
    predictions_prob = model.predict(val_gen, verbose=1)
    predictions = (predictions_prob > 0.5).astype(int).flatten()
    true_labels = val_gen.classes
    
    # Calculate metrics
    from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
    
    accuracy = accuracy_score(true_labels, predictions)
    precision = precision_score(true_labels, predictions)
    recall = recall_score(true_labels, predictions)
    f1 = f1_score(true_labels, predictions)
    
    print("\n" + "="*70)
    print("📊 EVALUATION RESULTS")
    print("="*70)
    print(f"Accuracy:  {accuracy:.4f} ({accuracy*100:.2f}%)")
    print(f"Precision: {precision:.4f} ({precision*100:.2f}%)")
    print(f"Recall:    {recall:.4f} ({recall*100:.2f}%)")
    print(f"F1-Score:  {f1:.4f} ({f1*100:.2f}%)")
    print("="*70)
    
    # Save metrics
    metrics = {
        'accuracy': float(accuracy),
        'precision': float(precision),
        'recall': float(recall),
        'f1_score': float(f1),
        'test_samples': len(true_labels)
    }
    
    output_dir = Path(args.output_dir)
    with open(output_dir / 'evaluation_metrics.json', 'w') as f:
        json.dump(metrics, f, indent=2)
    print(f"\n✓ Metrics saved to {output_dir / 'evaluation_metrics.json'}")
    
    return metrics


def main():
    """Main training function."""
    args = parse_args()
    
    print("="*70)
    print("🫁 PNEUMONIA DETECTION MODEL TRAINING")
    print("="*70)
    print(f"\nConfiguration:")
    print(f"  Data directory: {args.data_dir}")
    print(f"  Output directory: {args.output_dir}")
    print(f"  Model: {args.model}")
    print(f"  Epochs: {args.epochs}")
    print(f"  Batch size: {args.batch_size}")
    print(f"  Image size: {args.img_size}")
    print(f"  Learning rate: {args.learning_rate}")
    print("="*70)
    
    # Set random seeds
    np.random.seed(42)
    tf.random.set_seed(42)
    
    # Prepare data
    train_gen, val_gen, class_weights = prepare_data(
        args.data_dir, args.batch_size, args.img_size
    )
    
    # Create model
    model = create_model(args.model, args.img_size, args.learning_rate)
    print(f"\n✓ Model created with {model.count_params():,} parameters")
    
    # Train
    history = train_model(model, train_gen, val_gen, class_weights, args)
    
    # Evaluate
    metrics = evaluate_model(model, val_gen, args)
    
    print("\n" + "="*70)
    print("✅ TRAINING PIPELINE COMPLETE!")
    print("="*70)
    print("\nGenerated files:")
    print("  - pneumonia_model.h5 (final model)")
    print("  - pneumonia_model_best.h5 (best checkpoint)")
    print("  - training_history.json (training metrics)")
    print("  - evaluation_metrics.json (test results)")
    print("="*70)


if __name__ == "__main__":
    main()
