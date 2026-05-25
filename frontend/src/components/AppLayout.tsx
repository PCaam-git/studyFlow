import { Outlet } from 'react-router-dom';
import Header from './Header';

function AppLayout() {
    return (
        <>
            <Header />

            <main className="page-container">
                <Outlet /> {/*representa el contenido de la ruta actual.*/}
            </main>
        </>
    );
}

export default AppLayout;