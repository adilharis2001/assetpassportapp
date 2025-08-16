import {
  DynamicContextProvider,
} from "@dynamic-labs/sdk-react-core";
import { FlowWalletConnectors } from "@dynamic-labs/flow";
import AppContent from './components/AppContent';
import './App.css';

function App() {
  return (
    <DynamicContextProvider
      settings={{
        // You'll need to replace this with your actual environment ID from Dynamic dashboard
        environmentId: "4e5400e1-1c9c-4301-9c07-b66b8a279102",
        walletConnectors: [FlowWalletConnectors],
      }}
    >
      <AppContent />
    </DynamicContextProvider>
  );
}

export default App;