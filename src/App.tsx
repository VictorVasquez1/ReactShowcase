
// import { LanguageProvider } from "./context/LanguageContext.tsx";
// import { Header } from "./components/Header/Header";
// import { MainView } from "./views/MainView.tsx";

// export default function App() {
//   return (
//     <LanguageProvider>
//       <Header />
//       <MainView />
//     </LanguageProvider>
//   );
// }

import { useState } from "react";
import { MainView } from "./views/MainView";
import { TicTacToeView } from "./views/TicTacToeView";
import { PokeCollectionView } from "./views/PokeCollectionView";
import { ReactWordleView } from "./views/ReactWordleView";
import { VideoFeedView } from "./views/VideoFeedView";
import { Header } from "./components/Header/Header";

const viewsMap: Record<string, JSX.Element> = {
  TicTacToe: <TicTacToeView />,
  PokeCollection: <PokeCollectionView />,
  ReactWordle: <ReactWordleView />,
  VideoFeed: <VideoFeedView />
};

export default function App() {
  const [selectedView, setSelectedView] = useState<string | null>(null);

  return (
    <>
      <Header />
      {selectedView ? (
        <div>
          <button onClick={() => setSelectedView(null)}>⬅ Volver</button>
          {viewsMap[selectedView]}
        </div>
      ) : (
        <MainView onSelectComponent={setSelectedView} />
      )}
    </>
  );
}

