import { useState } from "react";
import { Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface AdviceNoteProps {
  id: string;
  content: string;
  likes: number;
  color: string;
  positionX: number;
  positionY: number;
  rotation: number;
}

const colorMap: Record<string, string> = {
  "pastel-pink": "bg-note-pink",
  "pastel-lavender": "bg-note-lavender",
  "pastel-mint": "bg-note-mint",
  "pastel-peach": "bg-note-peach",
  "pastel-cream": "bg-note-cream",
  "pastel-blue": "bg-note-blue",
};

export const AdviceNote = ({ id, content, likes, color, positionX, positionY, rotation }: AdviceNoteProps) => {
  const [currentLikes, setCurrentLikes] = useState(likes);
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLike = async () => {
    if (isLiked) return;

    setIsAnimating(true);
    setIsLiked(true);
    setCurrentLikes(prev => prev + 1);

    try {
      const { error } = await supabase
        .from("advice_notes")
        .update({ likes: currentLikes + 1 })
        .eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error liking note:", error);
      setIsLiked(false);
      setCurrentLikes(prev => prev - 1);
      toast.error("Couldn't add your like. Please try again!");
    } finally {
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  return (
    <div
      className="absolute cursor-default animate-appear"
      style={{
        left: `${positionX}%`,
        top: `${positionY}%`,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Pin SVG */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="8" r="4" fill="#E74C3C" />
          <path d="M12 8 L12 20" stroke="#8B4513" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Note */}
      <div
        className={`${colorMap[color] || "bg-note-pink"} p-6 rounded-lg shadow-note min-w-[200px] max-w-[280px] transition-all hover:shadow-xl hover:scale-105 border-2 border-foreground/5`}
      >
        <p className="text-foreground text-sm leading-relaxed whitespace-pre-wrap break-words mb-4">
          {content}
        </p>
        
        <button
          onClick={handleLike}
          disabled={isLiked}
          className={`flex items-center gap-2 text-sm font-medium transition-all ${
            isLiked ? "text-primary" : "text-muted-foreground hover:text-primary"
          } ${isAnimating ? "scale-125" : "scale-100"}`}
        >
          <Heart
            className={`w-4 h-4 transition-all ${isLiked ? "fill-primary" : ""}`}
          />
          <span>{currentLikes}</span>
        </button>
      </div>
    </div>
  );
};
