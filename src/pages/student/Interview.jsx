import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Interview.css";

export default function Interview() {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const interviewTimerRef = useRef(null);

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [elapsedTime, setElapsedTime] = useState(0); // track total duration

  // Fetch questions
  useEffect(() => {
    let mounted = true;
    axios.get("/api/questions.json")
      .then((response) => {
        if (!mounted) return;
        const questions = Array.isArray(response.data?.questions) ? response.data.questions : [];
        // Convert simple strings to objects with text property
        const formattedQuestions = questions.map((q, index) => 
          typeof q === 'string' ? { id: index, text: q, domain: 'general' } : q
        );
        setQuestions(formattedQuestions);
      })
      .catch((error) => {
        console.error("Failed to fetch questions:", error);
        setQuestions([]);
      })
      .finally(() => {
        if (mounted) setLoadingQuestions(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      try {
        stopInterview();
      } catch {}
    };
  }, []);

  // Start camera and mic
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (e) {
      console.error("Camera/mic not available", e);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const startRecording = () => {
    if (!streamRef.current || typeof MediaRecorder === "undefined") return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(streamRef.current);
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    mediaRecorderRef.current = recorder;
    recorder.start();
  };

  const stopRecording = async () => {
    return new Promise((resolve) => {
      const recorder = mediaRecorderRef.current;
      if (!recorder) return resolve(null);
      try {
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          mediaRecorderRef.current = null;
          chunksRef.current = [];
          resolve(blob);
        };
        if (recorder.state !== "inactive") {
          recorder.stop();
        } else {
          recorder.onstop?.();
        }
      } catch {
        mediaRecorderRef.current = null;
        chunksRef.current = [];
        resolve(null);
      }
    });
  };

  const startInterview = async () => {
    if (isRunning) return;
    await startCamera();
    setIsRunning(true);
    setCurrentIdx(0);
    setElapsedTime(0);

    // 20 min timer
    interviewTimerRef.current = setInterval(() => {
      setElapsedTime((t) => {
        if (t >= 20 * 60) {
          stopInterview();
          alert("Interview ended (20-minute limit reached)");
          return t;
        }
        return t + 1;
      });
    }, 1000);

    startRecording();
  };

  const sendAnswer = async (question, blob) => {
    try {
      const formData = new FormData();
      formData.append("question", question.text);
      formData.append("domain", question.domain || "general");
      formData.append("audio", blob, `q${question.id || currentIdx}.webm`);

      await axios.post("/api/submit_answer", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Answer submitted successfully for question:", question.text);
    } catch (error) {
      console.error("Failed to send answer:", error);
      // For now, just log the error since the endpoint doesn't exist
      // In production, you'd want to handle this more gracefully
    }
  };

  const nextQuestion = async () => {
    if (!isRunning) return;
    const blob = await stopRecording();

    const currentQuestion = questions[currentIdx];
    if (currentQuestion && blob) {
      await sendAnswer(currentQuestion, blob);
    }

    // move to next question
    const nextIdx = currentIdx + 1;
    if (nextIdx < questions.length) {
      setCurrentIdx(nextIdx);
      startRecording();
    } else {
      stopInterview();
      alert("Interview complete! ✅");
    }
  };

  const stopInterview = () => {
    setIsRunning(false);
    if (interviewTimerRef.current) {
      clearInterval(interviewTimerRef.current);
      interviewTimerRef.current = null;
    }
    stopCamera();
    const recorder = mediaRecorderRef.current;
    if (recorder) {
      try {
        if (recorder.state !== "inactive") {
          recorder.stop();
        }
      } finally {
        mediaRecorderRef.current = null;
        chunksRef.current = [];
      }
    }
  };

  const exitInterview = () => {
    stopInterview();
    navigate("/");
  };

  const currentQuestion = questions[currentIdx] || {};

  return (
    <div className="interview-root">
      <button className="interview-exit" onClick={exitInterview} aria-label="Exit interview">×</button>

      <div className="interview-top">
        {loadingQuestions ? (
          <div className="q-loading">Loading questions…</div>
        ) : (
          <div className="q-text">
            {currentQuestion.text || currentQuestion}
          </div>
        )}
      </div>

      <div className="interview-body">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="interview-video"
        />
      </div>

      <div className="interview-bottom">
        {!isRunning ? (
          <button 
            className="btn-primary" 
            onClick={startInterview} 
            disabled={loadingQuestions || questions.length === 0}
          >
            Start Interview
          </button>
        ) : (
          <>
            <button className="btn-outline" onClick={stopInterview}>
              Stop Interview
            </button>
            <button className="btn-primary" onClick={nextQuestion}>
              Next Question
            </button>
          </>
        )}
      </div>

      {isRunning && (
        <div className="interview-timer">
          Time: {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}
