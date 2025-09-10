import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';

interface ChapterLayoutProps {
  chapterNumber: number;
  title: string;
  description: string;
  children: React.ReactNode;
}

const ChapterLayout: React.FC<ChapterLayoutProps> = ({ 
  chapterNumber, 
  title, 
  description, 
  children 
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Chapters
        </Link>
      </div>

      {/* Chapter Header */}
      <div className="bg-white rounded-lg shadow-sm border p-8 mb-8">
        <div className="flex items-center mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mr-4">
            <span className="text-white font-bold text-lg">{chapterNumber}</span>
          </div>
          <div className="flex items-center text-blue-600">
            <BookOpen className="w-5 h-5 mr-2" />
            <span className="font-medium">Chapter {chapterNumber}</span>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
        <p className="text-lg text-gray-600">{description}</p>
      </div>

      {/* Chapter Content */}
      <div className="bg-white rounded-lg shadow-sm border p-8">
        {children}
      </div>
    </div>
  );
};

export default ChapterLayout;