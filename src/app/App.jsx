import CustomCursor from "../components/CustomCursor";
import MotionProvider from "../motion/MotionProvider";
import PortfolioPage from "./PortfolioPage";
import ThemeProvider from "../theme/ThemeProvider";
export default function App() {
  return <ThemeProvider><MotionProvider><CustomCursor /><PortfolioPage /></MotionProvider></ThemeProvider>;
}
