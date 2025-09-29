# Caption Craft - Video Captioning with Remotion

A local web application that allows users to upload MP4 videos, automatically generate captions, and render them onto the video using Remotion. The app supports multiple caption styles and provides excellent support for Hinglish (Hindi + English mixed) captions.

## Features

- 🎥 Upload and preview MP4 videos
- 🗣️ Automatic caption generation using Faster Whisper
- 🈂️ Full Hinglish support (Hindi + English) with proper font rendering
- 🎨 Multiple caption style presets
  - Bottom-centered
  - Top-aligned
  - Karaoke-style with word highlighting
- 🔄 Real-time preview with Remotion Player
- 💾 Export final video as MP4

## Prerequisites

- Node.js (v18 or higher)
- Python 3.8 or higher
- pip (Python package manager)

## Project Structure

```
.
├── Backend/               # Python backend for caption generation
│   ├── transcribe.py     # Faster Whisper implementation
│   └── requirements.txt  # Python dependencies
└── Frontend/
    └── caption-craft/    # React + Remotion frontend
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-name>
```

### 2. Backend Setup

```bash
cd Backend

# Create and activate a Python virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd Frontend/caption-craft

# Install Node.js dependencies
npm install
```

## Running the Application

1. **Start the Backend Server**

```bash
cd Backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
python index.js
```

The backend server will start on http://localhost:8000

2. **Start the Frontend Development Server**

```bash
cd Frontend/caption-craft
npm run dev
```

The frontend will be available at http://localhost:3000

## Using the Application

1. **Upload Video**

   - Click the "Upload Video" button
   - Select any MP4 file from your computer
   - The video will appear in the preview area

2. **Generate Captions**

   - Select the language (English or Hindi) from the dropdown
   - Click "Auto-generate Captions"
   - Wait for the captions to be generated (this may take a few minutes depending on video length)

3. **Customize Caption Style**

   - Use the "Caption Style" dropdown to choose from available presets:
     - Bottom: Traditional bottom-aligned captions
     - Top: Captions at the top of the video
     - Karaoke: Word-by-word highlighting with timing

4. **Export Video**
   - Click "Export Video with Captions"
   - A new window will open showing export progress
   - Once complete, you can download the rendered video

## Technical Details

- **Frontend Stack:**

  - React + TypeScript
  - Remotion for video rendering
  - Tailwind CSS for styling
  - Noto Sans + Noto Sans Devanagari fonts for Hinglish support

- **Backend Stack:**

  - Python with Flask
  - Faster Whisper for speech-to-text
  - Word-level timestamp generation

- **Caption Generation:**
  - Uses Faster Whisper (local CPU-based implementation)
  - Supports both English and Hindi languages
  - Provides word-level timestamps for karaoke effects

## Known Limitations

- Large video files (>200MB) are not supported
- Processing time depends on video length and CPU speed
- Export process may take several minutes for longer videos

## Troubleshooting

1. **Caption Generation Issues**

   - Ensure Python virtual environment is activated
   - Check if Faster Whisper is properly installed
   - Verify video file format is supported

2. **Video Export Problems**
   - Clear browser cache if export window doesn't open
   - Ensure sufficient disk space for rendered video
   - Check browser console for any error messages

## License

This project is provided as is, without any warranties. All rights reserved.
