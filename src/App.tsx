import { Button } from "@/components/ui/button";
import { useTitle } from "./hooks/useTitle";

function App() {
  useTitle("Ma super app React 19");
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Button>Click me</Button>
    </div>
  );
}

export default App;
