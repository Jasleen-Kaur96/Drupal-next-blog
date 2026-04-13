import { draftMode } from "next/headers";
import ExitButton from "./ExitButton";

export default async function PreviewBanner() {
  const { isEnabled } = await draftMode();

  if (!isEnabled) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-yellow-400 text-black px-4 py-2 flex items-center justify-between shadow-md">
      <span className="text-sm font-medium">🟡 Preview Mode Active</span>

      <ExitButton/>
    </div>
  );
}
