import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Camera, Upload, Droplets, Sun, Moon, Sparkles, ArrowRight, Check } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    question: 'What is your primary skin concern?',
    icon: Sparkles,
    options: [
      'Acne & Breakouts',
      'Dark Spots & Hyperpigmentation',
      'Fine Lines & Wrinkles',
      'Dryness & Dehydration',
      'Oiliness & Large Pores',
      'Sensitivity & Redness',
    ],
  },
  {
    id: 2,
    question: 'How would you describe your skin type?',
    icon: Droplets,
    options: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'],
  },
  {
    id: 3,
    question: 'How often do you cleanse your face?',
    icon: Sun,
    options: [
      'Once a day',
      'Twice a day',
      'More than twice a day',
      'Every other day',
      'Rarely',
    ],
  },
  {
    id: 4,
    question: 'Do you currently use sunscreen daily?',
    icon: Sun,
    options: ['Yes, every day', 'Sometimes', 'Rarely', 'Never'],
  },
  {
    id: 5,
    question: 'What time of day do you prefer your skincare routine?',
    icon: Moon,
    options: ['Morning', 'Evening', 'Both morning and evening', 'No specific time'],
  },
];

export function SkinScanPage() {
  const navigate = useNavigate();
  const [scanMode, setScanMode] = useState<'select' | 'upload' | 'quiz'>('select');
  const [scanning, setScanning] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setScanning(true);
      setTimeout(() => {
        navigate('/results');
      }, 3000);
    }
  };

  const handleQuizAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });

    if (currentQuestion < quizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      setTimeout(() => {
        navigate('/results');
      }, 500);
    }
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const currentQ = quizQuestions[currentQuestion];
  const Icon = currentQ?.icon;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        {/* Mode Selection */}
        {scanMode === 'select' && (
          <div className="text-center space-y-12">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl text-black tracking-tight">
                Analyze your skin
              </h1>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Choose how you'd like to get started with your personalized skincare journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {/* Upload Photo Option */}
              <div
                onClick={() => setScanMode('upload')}
                className="group cursor-pointer bg-gray-50 border border-gray-200 p-10 hover:bg-gray-100 transition-all"
              >
                <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto mb-8">
                  <Camera className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3 className="text-xl text-black mb-4 tracking-tight">
                  AI Skin Scan
                </h3>
                <p className="text-gray-500 mb-6">
                  Upload a selfie for instant AI-powered skin analysis
                </p>
                <div className="flex items-center justify-center text-black text-sm tracking-wide">
                  Start Scan
                  <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
                </div>
              </div>

              {/* Quiz Option */}
              <div
                onClick={() => setScanMode('quiz')}
                className="group cursor-pointer bg-gray-50 border border-gray-200 p-10 hover:bg-gray-100 transition-all"
              >
                <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto mb-8">
                  <Sparkles className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3 className="text-xl text-black mb-4 tracking-tight">
                  Take the Quiz
                </h3>
                <p className="text-gray-500 mb-6">
                  Answer 5 quick questions about your skin and lifestyle
                </p>
                <div className="flex items-center justify-center text-black text-sm tracking-wide">
                  Start Quiz
                  <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Mode */}
        {scanMode === 'upload' && !scanning && (
          <div className="space-y-12">
            <div className="text-center space-y-6">
              <h2 className="text-4xl text-black tracking-tight">
                Upload Your Photo
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                For best results, take a clear, well-lit photo of your face without makeup
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <label
                htmlFor="file-upload"
                className="block cursor-pointer bg-gray-50 border-2 border-dashed border-gray-300 p-16 hover:bg-gray-100 hover:border-gray-400 transition-all"
              >
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 border border-black flex items-center justify-center mx-auto">
                    <Upload className="w-7 h-7 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-black mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                  </div>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </label>

              <div className="mt-8 text-center">
                <Button
                  onClick={() => setScanMode('select')}
                  variant="outline"
                  className="border-black text-black hover:bg-gray-50 px-8 py-6 text-sm tracking-wide"
                >
                  Back to Options
                </Button>
              </div>
            </div>

            {/* Tips */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-50 border border-gray-200 p-8">
                <h3 className="text-sm text-black mb-6 tracking-wide uppercase">
                  Tips for the best scan
                </h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-black flex-shrink-0 mt-1 stroke-[1.5]" />
                    <span className="text-sm">Use natural lighting or well-lit environment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-black flex-shrink-0 mt-1 stroke-[1.5]" />
                    <span className="text-sm">Remove makeup and cleanse your face beforehand</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-black flex-shrink-0 mt-1 stroke-[1.5]" />
                    <span className="text-sm">Face the camera directly with a neutral expression</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-black flex-shrink-0 mt-1 stroke-[1.5]" />
                    <span className="text-sm">Ensure your entire face is visible in the frame</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Scanning Animation */}
        {scanning && (
          <div className="text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl text-black tracking-tight">
                Analyzing Your Skin
              </h2>
              <p className="text-lg text-gray-500">
                Our AI is examining your unique skin profile
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="w-48 h-48 mx-auto">
                <div className="w-full h-full border-4 border-gray-200 rounded-full relative">
                  <div className="absolute inset-0 border-4 border-black border-t-transparent rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-black stroke-[1.5]" />
                  </div>
                </div>
              </div>

              <div className="mt-16 space-y-6">
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  <span className="text-sm">Detecting skin type...</span>
                </div>
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  <span className="text-sm">Identifying concerns...</span>
                </div>
                <div className="flex items-center gap-4 text-gray-700">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  <span className="text-sm">Matching products...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiz Mode */}
        {scanMode === 'quiz' && (
          <div className="space-y-10">
            {/* Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </span>
                <span className="text-black">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-1 bg-gray-200" />
            </div>

            {/* Question */}
            <div className="bg-gray-50 border border-gray-200 p-10 lg:p-16">
              <div className="text-center space-y-8 mb-12">
                <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto">
                  {Icon && <Icon className="w-5 h-5 stroke-[1.5]" />}
                </div>
                <h2 className="text-2xl lg:text-3xl text-black tracking-tight">
                  {currentQ.question}
                </h2>
              </div>

              {/* Options */}
              <div className="grid gap-4 max-w-xl mx-auto">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuizAnswer(option)}
                    className={`p-5 border transition-all text-left ${
                      answers[currentQuestion] === option
                        ? 'border-black bg-white'
                        : 'border-gray-200 bg-white hover:border-black'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-black">{option}</span>
                      {answers[currentQuestion] === option && (
                        <div className="w-5 h-5 bg-black flex items-center justify-center">
                          <Check className="w-3 h-3 text-white stroke-[2]" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between max-w-xl mx-auto">
              <Button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                variant="outline"
                className="border-black text-black hover:bg-gray-50 text-sm tracking-wide"
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              <Button
                onClick={() => setScanMode('select')}
                variant="ghost"
                className="text-gray-500 hover:text-black text-sm"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
