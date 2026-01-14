import Router from './router/Router';

/*
const App = () => {
  return <Router />;
*/

import MyPage from './pages/MyPage/MyPage';
import RoomSearch from './pages/SearchRoom/RoomSearch';

const App = () => {
  return (
    <div>
      {/* <RoomSearch /> */}
      <MyPage />
    </div>
  );
};

export default App;
