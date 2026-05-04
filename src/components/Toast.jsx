// Toast.jsx  –  small pop-up notification that appears at the bottom of screen
// It auto-hides after a few seconds (controlled by the useToast hook in App)

function Toast({ message }) {
  return (
    <div className="
      fixed bottom-6 left-1/2 -translate-x-1/2
      bg-gray-800 text-white
      px-5 py-3 rounded-xl
      text-sm font-medium
      shadow-lg z-50
      animate-toast
      whitespace-nowrap
    ">
      {message}
    </div>
  )
}

export default Toast
