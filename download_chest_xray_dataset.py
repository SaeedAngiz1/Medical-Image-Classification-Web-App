#!/usr/bin/env python3
"""
Script to download the Chest X-Ray Pneumonia Dataset
This dataset is hosted on Kaggle: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia
"""

import os
import sys

def main():
    print("=" * 80)
    print("CHEST X-RAY PNEUMONIA DATASET DOWNLOAD")
    print("=" * 80)
    print()
    print("Dataset: Chest X-Ray Images (Pneumonia)")
    print("Source: Kaggle")
    print("Size: ~2.3GB (5,863 images)")
    print("URL: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia")
    print()
    print("=" * 80)
    print()
    
    print("OPTION 1: Download using Kaggle API (Recommended)")
    print("-" * 80)
    print("1. Install Kaggle: pip install kaggle")
    print("2. Get your Kaggle API token:")
    print("   - Go to https://www.kaggle.com/account")
    print("   - Scroll to 'API' section")
    print("   - Click 'Create New Token'")
    print("   - This downloads kaggle.json")
    print("3. Setup credentials:")
    print("   - Linux/Mac: mv kaggle.json ~/.kaggle/")
    print("   - Windows: move kaggle.json %USERPROFILE%\\.kaggle\\")
    print("   - chmod 600 ~/.kaggle/kaggle.json")
    print("4. Run: kaggle datasets download -d paultimothymooney/chest-xray-pneumonia")
    print("5. Unzip: unzip chest-xray-pneumonia.zip")
    print()
    
    print("OPTION 2: Manual Download")
    print("-" * 80)
    print("1. Visit: https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia")
    print("2. Click the 'Download' button (requires Kaggle account)")
    print("3. Extract the zip file to this directory")
    print()
    
    print("OPTION 3: Using opendatasets library")
    print("-" * 80)
    print("1. Install: pip install opendatasets")
    print("2. Run the following Python code:")
    print()
    print("   import opendatasets as od")
    print("   dataset_url = 'https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia'")
    print("   od.download(dataset_url)")
    print()
    print("   # You'll be prompted for Kaggle username and API key")
    print()
    
    print("=" * 80)
    print("After download, the dataset structure should be:")
    print("=" * 80)
    print()
    print("chest_xray/")
    print("├── train/")
    print("│   ├── NORMAL/         (1,341 images)")
    print("│   └── PNEUMONIA/      (3,875 images)")
    print("├── test/")
    print("│   ├── NORMAL/         (234 images)")
    print("│   └── PNEUMONIA/      (390 images)")
    print("└── val/")
    print("    ├── NORMAL/         (8 images)")
    print("    └── PNEUMONIA/      (8 images)")
    print()
    print("=" * 80)
    
    # Try automated download if possible
    try:
        import opendatasets as od
        print("\nDo you want to download now using opendatasets? (requires Kaggle credentials)")
        response = input("Enter 'yes' to proceed: ").strip().lower()
        
        if response == 'yes':
            print("\nStarting download...")
            dataset_url = 'https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia'
            od.download(dataset_url)
            print("\n✓ Download complete!")
            print("Dataset saved to: ./chest-xray-pneumonia/")
    except ImportError:
        print("\nNote: Install 'opendatasets' for automated download:")
        print("pip install opendatasets")
    except KeyboardInterrupt:
        print("\n\nDownload cancelled.")
    except Exception as e:
        print(f"\nError during download: {e}")
        print("Please try manual download method.")

if __name__ == "__main__":
    main()
