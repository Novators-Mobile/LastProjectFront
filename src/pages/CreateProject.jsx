import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LeftMenu from '../components/leftMenu';
import '../styles/all.css';
import '../styles/CreateProject.css'; // Новый файл стилей

function CreateProject() {
    const location = useLocation();
    const navigate = useNavigate();
    const [projectData, setProjectData] = useState({
        projectName: '',
        boundaryFile: null,
        terrainFile: null,
        drawingFile: null
    });

    const [uploadedFiles, setUploadedFiles] = useState({
        boundary: null,
        terrain: { name: 'ЦМР_лесозавод1.dem', size: '4.2 MB' },
        drawing: null
    });

    useEffect(() => {
        if (location.state?.projectName) {
            setProjectData(prev => ({
                ...prev,
                projectName: location.state.projectName
            }));
        }
    }, [location]);

    const handleFileUpload = (fileType, event) => {
        const file = event.target.files[0];
        if (file) {
            setUploadedFiles(prev => ({
                ...prev,
                [fileType]: {
                    name: file.name,
                    size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                    file: file
                }
            }));
        }
    };

    const removeFile = (fileType) => {
        setUploadedFiles(prev => ({
            ...prev,
            [fileType]: null
        }));
    };

    const handleCreateProject = () => {
        // Здесь будет логика создания проекта и отправки данных на сервер
        console.log('Создаем проект:', {
            ...projectData,
            files: uploadedFiles
        });
        
        // Переход на главную или страницу проекта
        navigate('/');
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (fileType, e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFileUpload(fileType, { target: { files: [file] } });
        }
    };

    return (
        <>
            <LeftMenu />
            <div className="create-project-container main-container">
                <main className="create-project-content">
                    <h1 className="project-title">{projectData.projectName || 'Новый проект'}</h1>
                    
                    <div className="upload-section">
                        {/* Границы участка */}
                        <div className="upload-card">
                            <div className="upload-header">
                                <h3>Границы участка (DWG/DXF)</h3>
                                <span className="required">*</span>
                            </div>
                            
                            <div 
                                className={`upload-area ${uploadedFiles.boundary ? 'has-file' : ''}`}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop('boundary', e)}
                                onClick={() => document.getElementById('boundary-input').click()}
                            >
                                {uploadedFiles.boundary ? (
                                    <div className="file-info">
                                        <div className="file-icon">📄</div>
                                        <div className="file-details">
                                            <div className="file-name">{uploadedFiles.boundary.name}</div>
                                            <div className="file-size">{uploadedFiles.boundary.size}</div>
                                        </div>
                                        <button 
                                            className="remove-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeFile('boundary');
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 18 20" fill="none">
                                                <path d="M1 5H17M7 9V15M11 9V15M2 5L3 17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19H13C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L16 5M6 5V2C6 1.73478 6.10536 1.48043 6.29289 1.29289C6.48043 1.10536 6.73478 1 7 1H11C11.2652 1 11.5196 1.10536 11.7071 1.29289C11.8946 1.48043 12 1.73478 12 2V5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg> 
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="upload-icon">+</div>
                                        <p className="upload-text">Добавьте файл</p>
                                    </>
                                )}
                                <input
                                    id="boundary-input"
                                    type="file"
                                    accept=".dwg,.dxf"
                                    onChange={(e) => handleFileUpload('boundary', e)}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>

                        {/* Цифровая модель рельефа */}
                        <div className="upload-card">
                            <div className="upload-header">
                                <h3>Цифровая модель рельефа (SHP/DEM/GeoTIFF)</h3>
                                <span className="required">*</span>
                            </div>
                            
                            <div 
                                className={`upload-area ${uploadedFiles.terrain ? 'has-file' : ''}`}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop('terrain', e)}
                                onClick={() => document.getElementById('terrain-input').click()}
                            >
                                {uploadedFiles.terrain ? (
                                    <div className="file-info">
                                        <div className="file-icon">🗺️</div>
                                        <div className="file-details">
                                            <div className="file-name">{uploadedFiles.terrain.name}</div>
                                            <div className="file-size">{uploadedFiles.terrain.size}</div>
                                        </div>
                                        <button 
                                            className="remove-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeFile('terrain');
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 18 20" fill="none">
                                                <path d="M1 5H17M7 9V15M11 9V15M2 5L3 17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19H13C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L16 5M6 5V2C6 1.73478 6.10536 1.48043 6.29289 1.29289C6.48043 1.10536 6.73478 1 7 1H11C11.2652 1 11.5196 1.10536 11.7071 1.29289C11.8946 1.48043 12 1.73478 12 2V5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg> 
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="upload-icon">+</div>
                                        <p className="upload-text">Добавьте файл</p>
                                    </>
                                )}
                                <input
                                    id="terrain-input"
                                    type="file"
                                    accept=".shp,.dem,.tiff,.tif"
                                    onChange={(e) => handleFileUpload('terrain', e)}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>

                        {/* Чертёж существующих объектов */}
                        <div className="upload-card">
                            <div className="upload-header">
                                <h3>Чертёж существующих объектов (DWG)</h3>
                            </div>
                            
                            <div 
                                className={`upload-area ${uploadedFiles.drawing ? 'has-file' : ''}`}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop('drawing', e)}
                                onClick={() => document.getElementById('drawing-input').click()}
                            >
                                {uploadedFiles.drawing ? (
                                    <div className="file-info">
                                        <div className="file-icon">📐</div>
                                        <div className="file-details">
                                            <div className="file-name">{uploadedFiles.drawing.name}</div>
                                            <div className="file-size">{uploadedFiles.drawing.size}</div>
                                        </div>
                                        <button 
                                            className="remove-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeFile('drawing');
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 18 20" fill="none">
                                                <path d="M1 5H17M7 9V15M11 9V15M2 5L3 17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19H13C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L16 5M6 5V2C6 1.73478 6.10536 1.48043 6.29289 1.29289C6.48043 1.10536 6.73478 1 7 1H11C11.2652 1 11.5196 1.10536 11.7071 1.29289C11.8946 1.48043 12 1.73478 12 2V5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg> 
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="upload-icon">+</div>
                                        <p className="upload-text">Добавьте файл</p>
                                    </>
                                )}
                                <input
                                    id="drawing-input"
                                    type="file"
                                    accept=".dwg"
                                    onChange={(e) => handleFileUpload('drawing', e)}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="actions-section">
                        <button 
                            className="create-btn"
                            onClick={handleCreateProject}
                            disabled={!uploadedFiles.boundary || !uploadedFiles.terrain}
                        >
                            Создать
                        </button>
                    </div>
                </main>
            </div>
        </>
    );
}

export default CreateProject;