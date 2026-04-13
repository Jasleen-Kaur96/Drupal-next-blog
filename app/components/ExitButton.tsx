"use client";

function ExitButton() {
  return (
    <button
      onClick={() => {
        window.location.href = "/api/exit-preview";
      }}
    >
      Exit Preview
    </button>
  );
}

export default ExitButton;
