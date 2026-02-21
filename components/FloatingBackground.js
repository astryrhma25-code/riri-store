export default function FloatingBackground() {
  const items = [
    { emoji: "🌸", left: "5%", size: 32, duration: 18, delay: 0 },
    { emoji: "✨", left: "15%", size: 26, duration: 16, delay: 3 },
    { emoji: "🌈", left: "30%", size: 34, duration: 20, delay: 1 },
    { emoji: "⭐", left: "45%", size: 28, duration: 17, delay: 5 },
    { emoji: "💫", left: "60%", size: 30, duration: 19, delay: 2 },
    { emoji: "🌼", left: "75%", size: 32, duration: 21, delay: 4 },
    { emoji: "🌺", left: "85%", size: 30, duration: 18, delay: 6 },
    { emoji: "🦋", left: "92%", size: 28, duration: 22, delay: 2 },
  ];

  return (
    <div className="floating-bg">
      {items.map((item, index) => (
        <div
          key={index}
          className="floating-item"
          style={{
            left: item.left,
            fontSize: item.size,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  );
}