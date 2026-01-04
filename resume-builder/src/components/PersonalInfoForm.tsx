import { PersonalInfo } from '../types/resume'
import { FormSection } from './FormSection'
import { FiUser } from 'react-icons/fi'

interface PersonalInfoFormProps {
    data: PersonalInfo
    onChange: (data: PersonalInfo) => void
}

/**
 * 个人信息表单
 * 收集用户的基本联系信息和个人简介
 */
export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
    const handleChange = (field: keyof PersonalInfo, value: string) => {
        onChange({ ...data, [field]: value })
    }

    return (
        <FormSection title="个人信息" icon={<FiUser />}>
            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">姓名 *</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="请输入您的姓名"
                        value={data.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">电子邮箱 *</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="example@email.com"
                        value={data.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">电话号码</label>
                    <input
                        type="tel"
                        className="form-input"
                        placeholder="+86 138-xxxx-xxxx"
                        value={data.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">所在地</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="城市, 省份"
                        value={data.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                    />
                </div>
            </div>

            <div className="form-group">
                <label className="form-label">个人网站 / LinkedIn</label>
                <input
                    type="url"
                    className="form-input"
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={data.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label className="form-label">个人简介 / 求职目标</label>
                <textarea
                    className="form-textarea"
                    placeholder="简要介绍您的专业背景、核心技能和职业目标..."
                    value={data.summary}
                    onChange={(e) => handleChange('summary', e.target.value)}
                    rows={4}
                />
            </div>
        </FormSection>
    )
}
