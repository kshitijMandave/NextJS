"use client";
import EventFunctionsState from "@/components/EventFunctionsState";

// NextJS hasn't any idea about this component, we sare saying NextJS this is Client Side

export default function Home() {
  return (
    <div>
      <h1>Hone Page</h1>
      <EventFunctionsState />
    </div>
  );
}
