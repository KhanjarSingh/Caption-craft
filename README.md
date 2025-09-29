# Caption Craft - Video Captioning with Remotion

A local web application that allows users to upload MP4 videos, automatically generate captions, and render them onto the video using Remotion. The app supports multiple caption styles and provides excellent support for Hinglish (Hindi + English mixed) captions.

## System Requirements

### Required Software

- **VS Code** (Latest version recommended)
- **Node.js** (Version 18.x or higher)
  ```bash
  node --version  # Should be v18.x.x or higher
  ```
- **Python** (Version 3.8 or higher)
  ```bash
  python --version  # Should be 3.8.x or higher
  ```
- **npm** (Version 9.x or higher)
  ```bash
  npm --version  # Should be 9.x.x or higher
  ```

### VS Code Extensions

- Install the following extensions for the best development experience:
  1. "JavaScript and TypeScript" by Microsoft
  2. "Python" by Microsoft
  3. "ESLint" for JavaScript linting
  4. "Prettier" for code formatting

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

## Setup Instructions in VS Code

### 1. Open Project in VS Code

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Open VS Code:
   ```bash
   code .
   ```

### 2. Backend Setup

1. Open a new terminal in VS Code (Terminal → New Terminal)
2. Navigate to the Backend directory:

   ```bash
   cd Backend
   ```

3. Install Node.js dependencies:

   ```bash
   npm install
   ```

4. Install Python dependencies:

   ```bash
   # On macOS/Linux:
   pip3 install -r requirements.txt

   # On Windows:
   pip install -r requirements.txt
   ```

5. Create a `.env` file in the Backend directory:
   ```env
   PORT=8000
   PYTHON_CMD=python3  # Use 'python' on Windows
   ```

### 3. Frontend Setup

1. Open another terminal in VS Code
2. Navigate to the Frontend directory:

   ```bash
   cd Frontend/caption-craft
   ```

3. Install Node.js dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. **Start the Backend Server**

In VS Code's terminal:

```bash
cd Backend
npm start  # This runs nodemon index.js for development
```

You should see:

- "Server running on port 8000"
- The backend server will be available at http://localhost:8000

2. **Start the Frontend Development Server**

In a new VS Code terminal:

```bash
cd Frontend/caption-craft
npm run dev
```

You should see:

- Development server starting up
- "Server ready" message
- The frontend will be available at http://localhost:3000

3. **Verify Everything is Running**

- Backend health check: Visit http://localhost:8000/api/health in your browser
- Frontend application: Visit http://localhost:3000 in your browser
- Both servers should be running without any console errors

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
