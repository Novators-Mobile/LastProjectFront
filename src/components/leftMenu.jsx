import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/leftMenu.css';

function LeftMenu() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [projectName, setProjectName] = useState('');
    const navigate = useNavigate();

    const user = {
        name: 'Анна',
        lastName: 'Иванова'
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setProjectName('');
    };

    const handleCreateProject = () => {
        if (projectName.trim()) {
            navigate('/create-project', {
                state: {
                    projectName
                }
            });
            handleCloseModal();
        }
    };

    const handleOpenProjects = () => {
        navigate('/');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleCreateProject();
        }
    };

    return (
        <>
            <nav className="app-left-menu">
                <div className="user-info">
                    <div className="user-avatar">АИ</div>
                    <div className="user-details">
                        <p>{user.name}</p>
                        <p>{user.lastName}</p>
                    </div>
                </div>
                
                <button 
                    className="add-project-btn"
                    onClick={handleOpenModal}
                >
                    <span>+</span>Новый проект
                </button>
                
                <button 
                    className="list-project-btn"
                    onClick={handleOpenProjects}
                >
                    Проекты
                </button>
            </nav>

            {/* Модальное окно */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div 
                        className="modal-content" 
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h3>Создать новый проект</h3>
                        </div>
                        <input
                            type="text"
                            className="modal-input"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Введите название"
                            autoFocus
                        />
                        <div className="modal-footer">
                            <button 
                                className="modal-btn modal-btn-cancel"
                                onClick={handleCloseModal}
                            >
                                Отменить
                            </button>
                            <button 
                                className={`modal-btn modal-btn-create ${!projectName.trim() ? 'disabled' : ''}`}
                                onClick={handleCreateProject}
                                disabled={!projectName.trim()}
                            >
                                Создать
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default LeftMenu;