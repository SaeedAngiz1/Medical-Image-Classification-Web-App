#!/usr/bin/env python3
"""
Script to make predictions using the trained pneumonia detection model.

Usage:
    python predict.py --image path/to/xray.jpeg
    python predict.py --image_dir path/to/folder/
"""

import os
import sys
import argparse
import json
from pathlib import Path
import numpy as np
from PIL import Image
import warnings
warnings.filterwarnings('ignore')

# Check if TensorFlow is available
try:
    from tensorflow.keras.models import load_model
    from tensorflow.keras.preprocessing.image import img_to_array, load_img
    print("✓ TensorFlow loaded successfully")
except ImportError:
    print("❌ Error: TensorFlow not installed")
    print("   Please run: pip install tensorflow")
    sys.exit(1)


def parse_args():
    """Parse command line arguments."""
    parser = argparse.ArgumentParser(description='Predict pneumonia from chest X-ray')
    parser.add_argument('--image', type=str, help='Path to single X-ray image')
    parser.add_argument('--image_dir', type=str, help='Path to directory of X-ray images')
    parser.add_argument('--model', type=str, default='pneumonia_model.h5',
                      help='Path to trained model file')
    parser.add_argument('--threshold', type=float, default=0.5,
                      help='Classification threshold (0-1)')
    parser.add_argument('--output', type=str, default='predictions.json',
                      help='Output file for predictions')
    return parser.parse_args()


def load_and_preprocess_image(image_path, target_size=(224, 224)):
    """
    Load and preprocess an image for prediction.
    
    Args:
        image_path: Path to the image file
        target_size: Target size for the image (width, height)
    
    Returns:
        Preprocessed image array
    """
    try:
        img = load_img(image_path, target_size=target_size)
        img_array = img_to_array(img)
        img_array = img_array / 255.0  # Normalize
        img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension
        return img_array, img
    except Exception as e:
        print(f"❌ Error loading image {image_path}: {e}")
        return None, None


def predict_single_image(model, image_path, threshold=0.5):
    """
    Make prediction on a single image.
    
    Args:
        model: Loaded Keras model
        image_path: Path to the image
        threshold: Classification threshold
    
    Returns:
        Dictionary with prediction results
    """
    img_array, original_img = load_and_preprocess_image(image_path)
    
    if img_array is None:
        return None
    
    # Make prediction
    prediction_prob = model.predict(img_array, verbose=0)[0][0]
    prediction_class = 'PNEUMONIA' if prediction_prob > threshold else 'NORMAL'
    confidence = prediction_prob if prediction_prob > threshold else (1 - prediction_prob)
    
    result = {
        'image_path': str(image_path),
        'image_name': Path(image_path).name,
        'prediction': prediction_class,
        'probability': float(prediction_prob),
        'confidence': float(confidence),
        'threshold': threshold
    }
    
    return result


def predict_batch(model, image_dir, threshold=0.5):
    """
    Make predictions on all images in a directory.
    
    Args:
        model: Loaded Keras model
        image_dir: Path to directory containing images
        threshold: Classification threshold
    
    Returns:
        List of prediction results
    """
    image_dir = Path(image_dir)
    image_extensions = ['.jpg', '.jpeg', '.png']
    image_files = []
    
    for ext in image_extensions:
        image_files.extend(list(image_dir.glob(f'*{ext}')))
        image_files.extend(list(image_dir.glob(f'*{ext.upper()}')))
    
    if not image_files:
        print(f"❌ No images found in {image_dir}")
        return []
    
    print(f"\n🔍 Found {len(image_files)} images to process...")
    
    results = []
    for idx, img_path in enumerate(image_files, 1):
        print(f"Processing {idx}/{len(image_files)}: {img_path.name}...", end=' ')
        result = predict_single_image(model, img_path, threshold)
        if result:
            results.append(result)
            print(f"✓ {result['prediction']} ({result['confidence']:.2%})")
        else:
            print("❌ Failed")
    
    return results


def print_prediction(result):
    """Print a formatted prediction result."""
    print("\n" + "="*70)
    print("🔍 PREDICTION RESULT")
    print("="*70)
    print(f"Image: {result['image_name']}")
    print(f"Prediction: {result['prediction']}")
    print(f"Confidence: {result['confidence']:.2%}")
    print(f"Probability (PNEUMONIA): {result['probability']:.4f}")
    
    if result['prediction'] == 'PNEUMONIA':
        print("\n⚠️  WARNING: Pneumonia detected!")
        print("   This prediction is for educational purposes only.")
        print("   Please consult a qualified healthcare professional.")
    else:
        print("\n✓ Normal X-ray (no pneumonia detected)")
    
    print("="*70)


def main():
    """Main prediction function."""
    args = parse_args()
    
    # Validate arguments
    if not args.image and not args.image_dir:
        print("❌ Error: Please provide either --image or --image_dir")
        sys.exit(1)
    
    print("="*70)
    print("🫁 PNEUMONIA DETECTION - INFERENCE")
    print("="*70)
    
    # Load model
    model_path = Path(args.model)
    if not model_path.exists():
        print(f"❌ Error: Model file not found: {model_path}")
        print("   Please train the model first or provide correct path")
        sys.exit(1)
    
    print(f"\n📦 Loading model from: {model_path}")
    try:
        model = load_model(model_path)
        print("✓ Model loaded successfully")
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        sys.exit(1)
    
    # Make predictions
    results = []
    
    if args.image:
        # Single image prediction
        print(f"\n🔍 Analyzing image: {args.image}")
        result = predict_single_image(model, args.image, args.threshold)
        if result:
            results.append(result)
            print_prediction(result)
        else:
            print("❌ Prediction failed")
    
    elif args.image_dir:
        # Batch prediction
        print(f"\n🔍 Analyzing images in: {args.image_dir}")
        results = predict_batch(model, args.image_dir, args.threshold)
        
        if results:
            # Print summary
            pneumonia_count = sum(1 for r in results if r['prediction'] == 'PNEUMONIA')
            normal_count = len(results) - pneumonia_count
            
            print("\n" + "="*70)
            print("📊 BATCH PREDICTION SUMMARY")
            print("="*70)
            print(f"Total images processed: {len(results)}")
            print(f"PNEUMONIA detected: {pneumonia_count} ({pneumonia_count/len(results)*100:.1f}%)")
            print(f"NORMAL: {normal_count} ({normal_count/len(results)*100:.1f}%)")
            print("="*70)
    
    # Save results
    if results:
        output_file = Path(args.output)
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2)
        print(f"\n✓ Results saved to: {output_file}")
    
    print("\n✅ Prediction complete!")
    print("="*70)


if __name__ == "__main__":
    main()
