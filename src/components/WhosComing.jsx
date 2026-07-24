"use client";
import { useEffect, useState } from "react";
import { getNodeData } from "@/lib/hackaApi";

function WhosComing() {
  const [node, setNode] = useState(null);

  useEffect(() => {
    getNodeData()
      .then((data) => setNode(data?.node ?? null))
      .catch(() => {});
  }, []);

  // The bot resets the count on Monday; Fri-Sun show last week's number.
  const sgDay = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "Asia/Singapore",
  });
  const isPostMeetup = ["Fri", "Sat", "Sun"].includes(sgDay);
  const useLast = node?.attending_count === 0 && isPostMeetup;
  const count = node
    ? useLast
      ? node.last_attending_count
      : node.attending_count
    : null;

  return (
    <p className="flex items-center gap-3 font-sourceCodePro text-sm font-semibold text-red-500">
      {count === null ? (
        <span className="animate-pulse">-- joining this Thursday</span>
      ) : (
        <>{count} joining this Thursday</>
      )}
      <span className="flex animate-pulse-border items-center gap-1.5 border border-red-600 bg-red-600/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.4)]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
        Live
      </span>
    </p>
  );
}

export default WhosComing;
