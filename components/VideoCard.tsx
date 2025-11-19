import React from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { VideoResource } from '../types';

export const VideoCard: React.FC<{ video: VideoResource }> = ({ video }) => {
  return (
    <a 
      href={video.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary-200 transition-all"
    >
      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
        <Play className="w-5 h-5 text-red-600 group-hover:text-white fill-current ml-1" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-slate-800 group-hover:text-primary-700 transition-colors">
          {video.title}
        </h4>
        <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
          <span>YouTube</span>
          {video.duration && (
            <>
              <span>•</span>
              <span>{video.duration}</span>
            </>
          )}
          <ExternalLink className="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </a>
  );
};
