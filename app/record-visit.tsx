"use client";
import { useEffect } from "react";
import { markExplored } from "./visitor-state";
export function RecordVisit({ id }: { id: string }) {
  useEffect(() => { markExplored(id); }, [id]);
  return null;
}

