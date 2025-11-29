
interface Props {
  onStep(): void;
  onStart(): void;
  onReset(): void;
}

export default function Controls({ onStep, onStart, onReset }: Props) {
  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={onStart}>Start</button>
      <button onClick={onStep}>Step</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}
