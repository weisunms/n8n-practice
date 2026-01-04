import { useState } from 'react'
import { ResumeData, createEmptyResumeData } from './types/resume'
import { PersonalInfoForm } from './components/PersonalInfoForm'
import { WorkExperienceForm } from './components/WorkExperienceForm'
import { EducationForm } from './components/EducationForm'
import { SkillsForm } from './components/SkillsForm'
import { ResumePreview } from './components/ResumePreview'
import { generatePDF } from './utils/pdfGenerator'
import { FiFileText, FiDownload } from 'react-icons/fi'

/**
 * 简历生成器主应用
 * 管理简历数据状态，协调各表单组件和预览组件
 */
function App() {
    const [resumeData, setResumeData] = useState<ResumeData>(createEmptyResumeData())
    const [isGenerating, setIsGenerating] = useState(false)

    /**
     * 处理 PDF 下载
     * 生成 PDF 文件并自动下载
     */
    const handleDownload = async () => {
        setIsGenerating(true)
        try {
            const filename = resumeData.personalInfo.fullName
                ? `${resumeData.personalInfo.fullName}_简历.pdf`
                : 'my-resume.pdf'
            await generatePDF('resume-content', filename)
        } catch (error) {
            console.error('下载失败:', error)
            alert('PDF 生成失败，请重试')
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <div className="app-container">
            {/* 顶部导航栏 */}
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">
                        <FiFileText size={24} />
                        简历生成器
                    </h1>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={handleDownload}
                        disabled={isGenerating}
                    >
                        <FiDownload size={18} />
                        {isGenerating ? '生成中...' : '下载 PDF'}
                    </button>
                </div>
            </header>

            {/* 主内容区 */}
            <main className="app-main">
                {/* 左侧表单区域 */}
                <div className="panel">
                    <div className="panel-header">
                        <h2 className="panel-title">填写简历信息</h2>
                    </div>
                    <div className="panel-content">
                        <PersonalInfoForm
                            data={resumeData.personalInfo}
                            onChange={(personalInfo) => setResumeData({ ...resumeData, personalInfo })}
                        />
                        <WorkExperienceForm
                            data={resumeData.workExperiences}
                            onChange={(workExperiences) => setResumeData({ ...resumeData, workExperiences })}
                        />
                        <EducationForm
                            data={resumeData.educations}
                            onChange={(educations) => setResumeData({ ...resumeData, educations })}
                        />
                        <SkillsForm
                            data={resumeData.skills}
                            onChange={(skills) => setResumeData({ ...resumeData, skills })}
                        />
                    </div>
                </div>

                {/* 右侧预览区域 */}
                <div className="panel resume-preview-container">
                    <div className="panel-header">
                        <h2 className="panel-title">简历预览</h2>
                    </div>
                    <div className="panel-content">
                        <ResumePreview data={resumeData} />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default App
