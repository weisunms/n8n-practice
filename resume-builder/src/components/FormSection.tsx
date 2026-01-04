import { useState, ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'

interface FormSectionProps {
    title: string
    icon?: ReactNode
    defaultExpanded?: boolean
    children: ReactNode
}

/**
 * 可折叠的表单区块组件
 * 用于组织表单的不同模块（个人信息、工作经验等）
 */
export function FormSection({
    title,
    icon,
    defaultExpanded = true,
    children
}: FormSectionProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded)

    return (
        <div className="form-section">
            <div
                className="form-section-header"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <h3 className="form-section-title">
                    {icon}
                    {title}
                </h3>
                <span className={`form-section-toggle ${isExpanded ? 'expanded' : ''}`}>
                    <FiChevronDown size={20} />
                </span>
            </div>
            {isExpanded && (
                <div className="form-section-body">
                    {children}
                </div>
            )}
        </div>
    )
}
