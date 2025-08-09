// import data from '../components/ComponentCard/dataComponentCard.json';
// import { ComponentCard } from '../components/ComponentCard/ComponentCard';
// import styles from './MainView.module.css';

// export function MainView() {
//   return (
//     <div>
//       <h1>Main View</h1>
//       <div className={styles["main-view-content"]}>
//         {data.map((item) => (
//           <ComponentCard
//             key={item.id}
//             img={item.img}
//             title={item.title}
//             tools={item.tools}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

import data from "../components/ComponentCard/dataComponentCard.json";
import { ComponentCard } from "../components/ComponentCard/ComponentCard";
import styles from "./MainView.module.css";

interface MainViewProps {
  onSelectComponent: (name: string) => void;
}

export function MainView({ onSelectComponent }: MainViewProps) {
  return (
    <div>
      <h1>Main View</h1>
      <div className={styles["main-view-content"]}>
        {data.map((item) => (
          <div key={item.id} onClick={() => onSelectComponent(item.name)}>
            <ComponentCard
              img={item.img}
              title={item.title}
              tools={item.tools}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
