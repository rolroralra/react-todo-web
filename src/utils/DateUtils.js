export function toLocalDateTimeString(date) {
  return (
    new Date(date).toLocaleDateString("ko-KR") +
    " " +
    new Date(date).toLocaleTimeString("ko-KR")
  );
}
