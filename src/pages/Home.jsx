import { useNavigate } from 'react-router-dom'
import LeftMenu from '../components/leftMenu'
import '../styles/all.css'
import '../styles/Home.css' // Импорт стилей
import imgMest from '../images/img_mest.png'
function Home() {
    const navigate = useNavigate();
    const projects = [
        {
            id: 1,
            title: 'Лесозавод №2',
            status: 'active'
        },
        {
            id: 2,
            title: 'Лесозавод №1',
            status: 'pending'
        },
        {
            id: 3,
            title: 'Складской комплекс',
            status: 'active'
        }
    ]

    const handleOpenProject = (id) => {
        return (e) => {
            e.stopPropagation(); // Останавливаем всплытие события
            navigate(`/project/${id}`);
        };
    };

    const handleDeleteProject = (id) => {
        return (e) => {
            e.stopPropagation(); // Останавливаем всплытие, чтобы не открывался проект
            if (window.confirm('Вы уверены, что хотите удалить этот проект?')) {
                console.log('Удаляем проект с id:', id);
                // Здесь будет логика удаления проекта
                // Например: deleteProject(id);
            }
        };
    };

    return (
        <>
            <LeftMenu/>
            <div className="home-container main-conteiner">

                {/* Основное содержимое */}
                <main className="home-content">
                    <h2>Проекты</h2>

                    {/* Секция с проектами */}
                    <section className="projects-section">
            
                    <div className="projects-grid">
                        {projects.map(project => (
                        <div key={project.id} 
                            className="project-card"    
                            style={{backgroundImage:`url("${imgMest}")`}}
                            onClick={handleOpenProject(project.id)}
                        >
                            <h3>{project.title}</h3>
                            <div className="project-meta">
                                <span className={`project-status status-${project.status}`}>
                                    {project.status === 'active' ? 'Активный' : 'На рассмотрении'}
                                </span>
                            </div>
                            <button 
                                className='delete-project'
                                onClick={handleDeleteProject(project.id)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 18 20" fill="none">
                                    <path d="M1 5H17M7 9V15M11 9V15M2 5L3 17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19H13C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L16 5M6 5V2C6 1.73478 6.10536 1.48043 6.29289 1.29289C6.48043 1.10536 6.73478 1 7 1H11C11.2652 1 11.5196 1.10536 11.7071 1.29289C11.8946 1.48043 12 1.73478 12 2V5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg> 
                            </button>
                        </div>
                        ))}
                    </div>
                    </section>
                </main>
            </div>
        </>
    )
}

export default Home