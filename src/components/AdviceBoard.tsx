import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdviceNote } from "./AdviceNote";
import type { Database } from "@/integrations/supabase/types";
import Draggable from "react-draggable";

type AdviceNoteType = Database["public"]["Tables"]["advice_notes"]["Row"];

export const AdviceBoard = () => {
  const [notes, setNotes] = useState<AdviceNoteType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [zOrder, setZOrder] = useState<{ [key: string]: number }>({});
  const [highestZ, setHighestZ] = useState(1);

  const fetchNotes = async () => {
    try {
      const { data, error } = await supabase
        .from("advice_notes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateNotePosition = async (id: string, x: number, y: number) => {
    try {
      const { error } = await supabase
        .from("advice_notes")
        .update({ position_x: x, position_y: y })
        .eq("id", id);
      if (error) throw error;
    } catch (error) {
      console.error("Error updating note position:", error);
    }
  };

  useEffect(() => {
    fetchNotes();

    const channel = supabase
      .channel("advice_notes_changes")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "advice_notes" },
        (payload) => {
          const newNote = payload.new as AdviceNoteType;
          setNotes((prev) => {
            if (prev.some((n) => n.id === newNote.id)) return prev;
            return [newNote, ...prev];
          });
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "advice_notes" },
        (payload) => {
          const updated = payload.new as AdviceNoteType;
          setNotes((prev) =>
            prev.map((n) => (n.id === updated.id ? updated : n))
          );
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "advice_notes" },
        (payload) => {
          const deleted = payload.old as AdviceNoteType;
          setNotes((prev) => prev.filter((n) => n.id !== deleted.id));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-float text-6xl mb-4">💌</div>
          <p className="text-muted-foreground">Loading wisdom...</p>
        </div>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center animate-appear">
          <div className="text-6xl mb-4">📌</div>
          <p className="text-lg text-muted-foreground">
            No advice yet! Be the first to share your wisdom.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full">
      {/* 🌸 Title Section */}
      <h1 className="text-4xl font-semibold text-center mb-6 text-foreground tracking-wide">
        🌷 Bouquet of Notes 🌷
      </h1>

      {/* 📝 The Board */}
      <div
        className="relative w-full bg-background/50 rounded-3xl border-4 border-border shadow-soft overflow-y-auto overflow-x-hidden"
        style={{
          position: "relative",
          minHeight: "1800px",
          padding: "2rem",
        }}
      >
        {[...notes].reverse().map((note) => (
          <Draggable
            key={note.id}
            defaultPosition={{
              x: note.position_x || Math.random() * 300,
              y: note.position_y || Math.random() * 200,
            }}
            onStart={(e) => {
              // 🪄 Prevent dragging when tapping the like button
              const target = e.target as HTMLElement;
              if (target.closest("button")) return false;

              setHighestZ((prev) => prev + 1);
              setZOrder((prev) => ({ ...prev, [note.id]: highestZ + 1 }));
            }}
            onStop={(_, data) => {
              void updateNotePosition(String(note.id), data.x, data.y);
            }}
          >
            <div
              style={{
                position: "absolute",
                zIndex: zOrder[note.id] || 1,
                transition: "z-index 0.1s ease-in-out",
              }}
            >
              <AdviceNote
                id={note.id}
                content={note.content}
                likes={note.likes}
                color={note.color}
                positionX={note.position_x}
                positionY={note.position_y}
                rotation={note.rotation}
              />
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
};
