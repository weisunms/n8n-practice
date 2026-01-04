import { Skill, createEmptySkill } from '../types/resume'
import { FormSection } from './FormSection'
import { FiStar, FiPlus, FiTrash2 } from 'react-icons/fi'

interface SkillsFormProps {
    data: Skill[]
    onChange: (data: Skill[]) => void
}

/**
 * 技能表单
 * 管理用户的技能列表和熟练程度
 */
export function SkillsForm({ data, onChange }: SkillsFormProps) {
    const handleAdd = () => {
        onChange([...data, createEmptySkill()])
    }

    const handleRemove = (id: string) => {
        onChange(data.filter(item => item.id !== id))
    }

    const handleChange = (id: string, field: keyof Skill, value: string) => {
        onChange(data.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ))
    }

    const levelLabels = {
        beginner: '入门',
        intermediate: '熟练',
        advanced: '精通',
        expert: '专家'
    }

    return (
        <FormSection title="专业技能" icon={<FiStar />} defaultExpanded={false}>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
                {data.map((skill) => (
                    <div
                        key={skill.id}
                        className="animate-scale-in"
                        style={{
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center',
                            padding: '0.5rem',
                            background: 'var(--bg-secondary)',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-color)'
                        }}
                    >
                        <input
                            type="text"
                            className="form-input"
                            placeholder="技能名称"
                            value={skill.name}
                            onChange={(e) => handleChange(skill.id, 'name', e.target.value)}
                            style={{ flex: 1 }}
                        />
                        <select
                            className="form-select"
                            value={skill.level}
                            onChange={(e) => handleChange(skill.id, 'level', e.target.value)}
                            style={{ width: '100px' }}
                        >
                            {Object.entries(levelLabels).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                        <button
                            type="button"
                            className="btn btn-icon btn-sm"
                            onClick={() => handleRemove(skill.id)}
                            title="删除此项"
                        >
                            <FiTrash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>

            <button type="button" className="add-item-btn mt-md" onClick={handleAdd}>
                <FiPlus size={18} />
                添加技能
            </button>
        </FormSection>
    )
}
