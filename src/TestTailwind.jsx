export default function TestTailwind() {
  return (
    <div className="p-4 bg-blue-500 text-white">
      <h1 className="text-2xl font-bold">Tailwind CSS Test</h1>
      <p className="mt-2">If you can see this blue background and white text, Tailwind CSS is working.</p>
      <div className="mt-4 p-2 bg-red-500 rounded">
        <p className="text-white">This should have a red background</p>
      </div>
    </div>
  );
}