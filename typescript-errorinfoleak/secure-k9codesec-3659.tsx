"use client";
export function LoadError({ message }: { message: string }) {
  return <p role="alert">{message}</p>;
}
