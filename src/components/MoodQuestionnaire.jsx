import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MoodQuestionnaire = ({ onComplete, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 'energy',
      type: 'slider',
      question: 'How would you rate your current energy level?',
      subtitle: 'Move the slider to match how energetic you feel right now',
      min: 1,
      max: 10,
      labels: ['Low Energy', 'High Energy'],
      aria: 'Energy level slider from 1 to 10'
    },
    {
      id: 'emotionalTone',
      type: 'multiple-choice',
      question: 'Which word best describes your current emotional state?',
      subtitle: 'Choose the emotion that resonates most with you right now',
      options: ['Calm', 'Anxious', 'Sad', 'Joyful', 'Angry', 'Hopeful'],
      aria: 'Select your current emotional state'
    },
    {
      id: 'mentalFocus',
      type: 'scale',
      question: 'How is your mental focus right now?',
      subtitle: 'Rate your ability to concentrate and think clearly',
      options: [
        { value: 1, label: 'Very Scattered' },
        { value: 2, label: 'Somewhat Scattered' },
        { value: 3, label: 'Neutral' },
        { value: 4, label: 'Somewhat Sharp' },
        { value: 5, label: 'Very Sharp' }
      ],
      aria: 'Rate your mental focus level'
    },
    {
      id: 'socialDesire',
      type: 'multiple-choice',
      question: 'What kind of social setting do you prefer right now?',
      subtitle: 'Think about whether you want to be around people or not',
      options: ['Alone', 'With close friends', 'With a crowd'],
      aria: 'Select your preferred social setting'
    },
    {
      id: 'copingStyle',
      type: 'multiple-choice',
      question: 'How would you like music to affect your mood?',
      subtitle: 'Choose how you want music to influence your current state',
      options: ['Match mood', 'Uplift me', 'Calm me', 'Surprise me'],
      aria: 'Select how you want music to affect your mood'
    },
    {
      id: 'timeContext',
      type: 'multiple-choice',
      question: 'What are you doing or planning to do?',
      subtitle: 'Select the activity that best matches your current context',
      options: ['Studying', 'Relaxing', 'Exercising', 'Commuting', 'Chilling'],
      aria: 'Select your current or planned activity'
    }
  ];

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      onBack();
    }
  };

  const isAnswered = answers[questions[currentQuestion].id] !== undefined;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const renderQuestion = (question) => {
    const currentValue = answers[question.id];

    switch (question.type) {
      case 'slider':
        return (
          <div className="space-y-6">
            <div className="px-4">
              <input
                type="range"
                min={question.min}
                max={question.max}
                value={currentValue || 5}
                onChange={(e) => handleAnswer(parseInt(e.target.value))}
                className="w-full h-3 bg-gradient-to-r from-purple-200 to-blue-200 rounded-lg appearance-none cursor-pointer music-slider"
                aria-label={question.aria}
              />
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>{question.labels[0]}</span>
                <span className="font-bold text-lg text-purple-600">
                  {currentValue || 5}
                </span>
                <span>{question.labels[1]}</span>
              </div>
            </div>
          </div>
        );

      case 'multiple-choice':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options.map((option, index) => (
              <motion.button
                key={option}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  currentValue === option
                    ? 'border-purple-500 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
                }`}
                aria-label={`${question.aria}: ${option}`}
              >
                <span className="font-medium">{option}</span>
              </motion.button>
            ))}
          </div>
        );

      case 'scale':
        return (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-3 rounded-xl border-2 transition-all duration-300 flex items-center justify-between ${
                  currentValue === option.value
                    ? 'border-purple-500 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
                }`}
                aria-label={`${question.aria}: ${option.label}`}
              >
                <span className="font-medium">{option.label}</span>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < option.value ? 'bg-purple-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question Content */}
      <AnimatePresence mode="wait" custom={1}>
        <motion.div
          key={currentQuestion}
          custom={1}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="space-y-6 min-h-[300px]"
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              {questions[currentQuestion].question}
            </h2>
            <p className="text-gray-600 text-lg">
              {questions[currentQuestion].subtitle}
            </p>
          </div>

          <div className="mt-8">
            {renderQuestion(questions[currentQuestion])}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrevious}
          className="flex items-center space-x-2 px-6 py-3 text-gray-600 hover:text-purple-600 transition-colors duration-300"
          aria-label="Previous question"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{currentQuestion === 0 ? 'Back to Welcome' : 'Previous'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: isAnswered ? 1.05 : 1 }}
          whileTap={{ scale: isAnswered ? 0.95 : 1 }}
          onClick={handleNext}
          disabled={!isAnswered}
          className={`flex items-center space-x-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
            isAnswered
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          aria-label={currentQuestion === questions.length - 1 ? "Generate playlist" : "Next question"}
        >
          <span>
            {currentQuestion === questions.length - 1 ? 'Generate Playlist' : 'Next'}
          </span>
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Reduced Motion Indicator */}
      <div className="sr-only" aria-live="polite">
        Currently on question {currentQuestion + 1} of {questions.length}
      </div>
    </div>
  );
};

export default MoodQuestionnaire;