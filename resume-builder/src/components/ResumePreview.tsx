import { ResumeData } from '../types/resume'
import { FiMail, FiPhone, FiMapPin, FiGlobe } from 'react-icons/fi'

interface ResumePreviewProps {
    data: ResumeData
}

/**
 * 简历预览组件
 * 以专业的格式展示简历内容
 */
export function ResumePreview({ data }: ResumePreviewProps) {
    const { personalInfo, workExperiences, educations, skills } = data

    /**
     * 格式化日期显示
     * 将 YYYY-MM 格式转换为 YYYY年MM月
     */
    const formatDate = (dateStr: string): string => {
        if (!dateStr) return ''
        const [year, month] = dateStr.split('-')
        return `${year}年${month}月`
    }

    const hasPersonalInfo = personalInfo.fullName || personalInfo.email
    const hasWorkExperience = workExperiences.some(exp => exp.company || exp.position)
    const hasEducation = educations.some(edu => edu.school || edu.degree)
    const hasSkills = skills.some(skill => skill.name)

    // 如果没有任何内容，显示空状态提示
    if (!hasPersonalInfo && !hasWorkExperience && !hasEducation && !hasSkills) {
        return (
            <div className="resume-preview">
                <div className="resume-empty-state">
                    <p>开始填写左侧表单</p>
                    <p>您的简历将在此处实时预览</p>
                </div>
            </div>
        )
    }

    return (
        <div className="resume-preview" id="resume-content">
            {/* 个人信息头部 */}
            <header className="resume-header">
                <h1 className="resume-name">
                    {personalInfo.fullName || '您的姓名'}
                </h1>

                <div className="resume-contact">
                    {personalInfo.email && (
                        <span className="resume-contact-item">
                            <FiMail size={14} />
                            {personalInfo.email}
                        </span>
                    )}
                    {personalInfo.phone && (
                        <span className="resume-contact-item">
                            <FiPhone size={14} />
                            {personalInfo.phone}
                        </span>
                    )}
                    {personalInfo.address && (
                        <span className="resume-contact-item">
                            <FiMapPin size={14} />
                            {personalInfo.address}
                        </span>
                    )}
                    {personalInfo.website && (
                        <span className="resume-contact-item">
                            <FiGlobe size={14} />
                            {personalInfo.website}
                        </span>
                    )}
                </div>

                {personalInfo.summary && (
                    <p className="resume-summary">{personalInfo.summary}</p>
                )}
            </header>

            {/* 工作经验 */}
            {hasWorkExperience && (
                <section className="resume-section">
                    <h2 className="resume-section-title">工作经验</h2>
                    {workExperiences
                        .filter(exp => exp.company || exp.position)
                        .map(exp => (
                            <div key={exp.id} className="resume-experience-item">
                                <div className="resume-experience-header">
                                    <div>
                                        <div className="resume-company">{exp.company}</div>
                                        <div className="resume-position">{exp.position}</div>
                                    </div>
                                    <div className="resume-date">
                                        {formatDate(exp.startDate)} - {exp.isCurrentJob ? '至今' : formatDate(exp.endDate)}
                                    </div>
                                </div>
                                {exp.description && (
                                    <p className="resume-description">{exp.description}</p>
                                )}
                            </div>
                        ))}
                </section>
            )}

            {/* 教育背景 */}
            {hasEducation && (
                <section className="resume-section">
                    <h2 className="resume-section-title">教育背景</h2>
                    {educations
                        .filter(edu => edu.school || edu.degree)
                        .map(edu => (
                            <div key={edu.id} className="resume-education-item">
                                <div className="resume-education-header">
                                    <div>
                                        <div className="resume-school">{edu.school}</div>
                                        <div className="resume-degree">
                                            {edu.degree}{edu.major && ` · ${edu.major}`}
                                        </div>
                                    </div>
                                    <div className="resume-date">
                                        {formatDate(edu.graduationDate)}
                                    </div>
                                </div>
                                {edu.description && (
                                    <p className="resume-description">{edu.description}</p>
                                )}
                            </div>
                        ))}
                </section>
            )}

            {/* 技能 */}
            {hasSkills && (
                <section className="resume-section">
                    <h2 className="resume-section-title">专业技能</h2>
                    <div className="resume-skills">
                        {skills
                            .filter(skill => skill.name)
                            .map(skill => (
                                <span key={skill.id} className="resume-skill-tag">
                                    {skill.name}
                                </span>
                            ))}
                    </div>
                </section>
            )}
        </div>
    )
}
