import { WorkExperience, createEmptyWorkExperience } from '../types/resume'
import { FormSection } from './FormSection'
import { FiBriefcase, FiPlus, FiTrash2 } from 'react-icons/fi'

interface WorkExperienceFormProps {
    data: WorkExperience[]
    onChange: (data: WorkExperience[]) => void
}

/**
 * 工作经验表单
 * 支持添加、编辑和删除多条工作经历
 */
export function WorkExperienceForm({ data, onChange }: WorkExperienceFormProps) {
    const handleAdd = () => {
        onChange([...data, createEmptyWorkExperience()])
    }

    const handleRemove = (id: string) => {
        onChange(data.filter(item => item.id !== id))
    }

    const handleChange = (id: string, field: keyof WorkExperience, value: string | boolean) => {
        onChange(data.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ))
    }

    return (
        <FormSection title="工作经验" icon={<FiBriefcase />}>
            {data.map((experience, index) => (
                <div key={experience.id} className="list-item animate-scale-in">
                    <div className="list-item-header">
                        <span className="text-muted text-sm">工作经历 #{index + 1}</span>
                        <div className="list-item-actions">
                            <button
                                type="button"
                                className="btn btn-icon btn-sm"
                                onClick={() => handleRemove(experience.id)}
                                title="删除此项"
                            >
                                <FiTrash2 size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">公司名称</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="公司名称"
                                value={experience.company}
                                onChange={(e) => handleChange(experience.id, 'company', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">职位</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="您的职位"
                                value={experience.position}
                                onChange={(e) => handleChange(experience.id, 'position', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">开始日期</label>
                            <input
                                type="month"
                                className="form-input"
                                value={experience.startDate}
                                onChange={(e) => handleChange(experience.id, 'startDate', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">结束日期</label>
                            <input
                                type="month"
                                className="form-input"
                                value={experience.endDate}
                                disabled={experience.isCurrentJob}
                                onChange={(e) => handleChange(experience.id, 'endDate', e.target.value)}
                            />
                            <label className="form-checkbox mt-sm">
                                <input
                                    type="checkbox"
                                    checked={experience.isCurrentJob}
                                    onChange={(e) => handleChange(experience.id, 'isCurrentJob', e.target.checked)}
                                />
                                <span className="text-sm">目前在职</span>
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">工作描述</label>
                        <textarea
                            className="form-textarea"
                            placeholder="描述您的主要职责和成就..."
                            value={experience.description}
                            onChange={(e) => handleChange(experience.id, 'description', e.target.value)}
                            rows={3}
                        />
                    </div>
                </div>
            ))}

            <button type="button" className="add-item-btn" onClick={handleAdd}>
                <FiPlus size={18} />
                添加工作经历
            </button>
        </FormSection>
    )
}
