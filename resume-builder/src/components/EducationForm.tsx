import { Education, createEmptyEducation } from '../types/resume'
import { FormSection } from './FormSection'
import { FiBook, FiPlus, FiTrash2 } from 'react-icons/fi'

interface EducationFormProps {
    data: Education[]
    onChange: (data: Education[]) => void
}

/**
 * 教育背景表单
 * 支持添加、编辑和删除多条教育经历
 */
export function EducationForm({ data, onChange }: EducationFormProps) {
    const handleAdd = () => {
        onChange([...data, createEmptyEducation()])
    }

    const handleRemove = (id: string) => {
        onChange(data.filter(item => item.id !== id))
    }

    const handleChange = (id: string, field: keyof Education, value: string) => {
        onChange(data.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ))
    }

    return (
        <FormSection title="教育背景" icon={<FiBook />} defaultExpanded={false}>
            {data.map((edu, index) => (
                <div key={edu.id} className="list-item animate-scale-in">
                    <div className="list-item-header">
                        <span className="text-muted text-sm">教育经历 #{index + 1}</span>
                        <div className="list-item-actions">
                            <button
                                type="button"
                                className="btn btn-icon btn-sm"
                                onClick={() => handleRemove(edu.id)}
                                title="删除此项"
                            >
                                <FiTrash2 size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">学校名称</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="学校名称"
                                value={edu.school}
                                onChange={(e) => handleChange(edu.id, 'school', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">学位</label>
                            <select
                                className="form-select"
                                value={edu.degree}
                                onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                            >
                                <option value="">选择学位</option>
                                <option value="高中">高中</option>
                                <option value="大专">大专</option>
                                <option value="本科">本科</option>
                                <option value="硕士">硕士</option>
                                <option value="博士">博士</option>
                                <option value="MBA">MBA</option>
                                <option value="其他">其他</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">专业</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="专业名称"
                                value={edu.major}
                                onChange={(e) => handleChange(edu.id, 'major', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">毕业时间</label>
                            <input
                                type="month"
                                className="form-input"
                                value={edu.graduationDate}
                                onChange={(e) => handleChange(edu.id, 'graduationDate', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">补充说明（可选）</label>
                        <textarea
                            className="form-textarea"
                            placeholder="GPA、奖学金、相关课程等..."
                            value={edu.description}
                            onChange={(e) => handleChange(edu.id, 'description', e.target.value)}
                            rows={2}
                        />
                    </div>
                </div>
            ))}

            <button type="button" className="add-item-btn" onClick={handleAdd}>
                <FiPlus size={18} />
                添加教育经历
            </button>
        </FormSection>
    )
}
