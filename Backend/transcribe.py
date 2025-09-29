import sys
import json
import os
from faster_whisper import WhisperModel


models = {
    'en': WhisperModel("base", device="cpu", compute_type="int8"),  
    'hi': WhisperModel("medium", device="cpu", compute_type="int8")  
}

def transcribe_video(video_path, language='en'):
    if not os.path.exists(video_path):
        raise FileNotFoundError(f"Video file not found: {video_path}")

    print(f"Starting transcription for: {video_path} in {language}", file=sys.stderr)


    model = models.get(language, models['en'])


    settings = {
        'en': {
            'language': 'en',
            'initial_prompt': "Transcribe this content in English with precise word timestamps.",
            'beam_size': 3,
            'best_of': 3
        },
        'hi': {
            'language': 'hi',
            'initial_prompt': "यह सामग्री हिंदी में है। कृपया देवनागरी लिपि में ट्रांसक्राइब करें।",
            'beam_size': 3,
            'best_of': 3
        }
    }.get(language, {})


    segments, info = model.transcribe(
        video_path,
        word_timestamps=True,
        task="transcribe",
        temperature=0.0,
        **settings
    )


    captions = []
    for segment in segments:
        text = segment.text.strip()
        if not text:
            continue

        caption = {
            "start": round(segment.start, 2),
            "end": round(segment.end, 2),
            "text": text,
            "confidence": round(segment.avg_logprob, 3) if hasattr(segment, 'avg_logprob') else None
        }


        if hasattr(segment, 'words') and segment.words:
            caption["words"] = [
                {
                    "word": word.word,
                    "start": round(word.start, 2),
                    "end": round(word.end, 2),
                    "probability": round(word.probability, 3)
                }
                for word in segment.words
            ]

        captions.append(caption)

    print(f"Transcription completed. Generated {len(captions)} caption segments.", file=sys.stderr)
    return captions

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python transcribe.py <video_path> [language]", file=sys.stderr)
        sys.exit(1)

    video_path = sys.argv[1]
    language = sys.argv[2] if len(sys.argv) > 2 else 'en'

    try:
        captions = transcribe_video(video_path, language)
        print(json.dumps(captions))
    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        sys.exit(1)
        captions = transcribe_video(video_path)
        print(json.dumps(captions, ensure_ascii=False, indent=2))
    except Exception as e:
        print(json.dumps({"error": str(e)}), file=sys.stderr)
        sys.exit(1)
