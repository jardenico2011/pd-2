export function PrimaryButton({ Submit, onClick }) {
  return (
    <button onClick={onClick}>
      {Submit}
    </button>
  );
}

export function IconButton({ Submit, onClick }) {
  return (
    <button onClick={onClick}>
      🔍 {Submit}
    </button>
  );
}