import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface AdviceFormProps {
  onSuccess: () => void;
}

const PASTEL_COLORS = [
  "pastel-pink",
  "pastel-lavender",
  "pastel-mint",
  "pastel-peach",
  "pastel-cream",
  "pastel-blue",
];

export const AdviceForm = ({ onSuccess }: AdviceFormProps) => {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error("Please write some advice before submitting!");
      return;
    }

    if (content.length > 200) {
      toast.error("Please keep your advice under 200 letters!");
      return;
    }

    setIsSubmitting(true);

    try {
      const randomColor =
        PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];

      const randomX = Math.floor(Math.random() * 600);  
      const randomY = Math.floor(Math.random() * 1200); 
      const randomRotation = Math.random() * 10 - 5;

      const { error } = await supabase.from("advice_notes").insert({
        content: content.trim(),
        color: randomColor,
        position_x: randomX,
        position_y: randomY,
        rotation: randomRotation,
      });

      if (error) throw error;

      toast.success("Your wisdom has been pinned! 🐞");
      setContent("");
      onSuccess();
    } catch (error) {
      console.error("Error submitting advice:", error);
      toast.error("Oops! Couldn't pin your advice. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto mb-8 animate-appear"
    >
      <div className="bg-card rounded-2xl p-6 shadow-soft border-2 border-border">
        <h2 className="text-2xl font-semibold text-center mb-2 text-foreground">
          Share your words 🍁
        </h2>
        <p className="text-muted-foreground text-center mb-4 text-sm">
          (max 200 letters, anonymous)
        </p>

        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Say whatever your heart desires..."
          className="min-h-[120px] resize-none border-2 focus:border-primary transition-colors text-base"
          maxLength={200}
        />

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-muted-foreground">
            {content.length}/200 characters
          </span>
          <Button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="rounded-full px-6 font-semibold shadow-md hover:shadow-lg transition-all"
          >
            {isSubmitting ? "Pinning..." : "Pin it! 📌"}
          </Button>
        </div>
      </div>
    </form>
  );
};
