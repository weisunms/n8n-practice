/**
 * 简历数据类型定义
 * 定义简历中各个模块的数据结构
 */

/** 个人信息 */
export interface PersonalInfo {
    fullName: string
    email: string
    phone: string
    address: string
    website: string
    summary: string
}

/** 工作经历 */
export interface WorkExperience {
    id: string
    company: string
    position: string
    startDate: string
    endDate: string
    isCurrentJob: boolean
    description: string
}

/** 教育背景 */
export interface Education {
    id: string
    school: string
    degree: string
    major: string
    graduationDate: string
    description: string
}

/** 技能 */
export interface Skill {
    id: string
    name: string
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

/** 完整简历数据 */
export interface ResumeData {
    personalInfo: PersonalInfo
    workExperiences: WorkExperience[]
    educations: Education[]
    skills: Skill[]
}

/** 生成唯一ID */
export const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/** 创建空的工作经历 */
export const createEmptyWorkExperience = (): WorkExperience => ({
    id: generateId(),
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    isCurrentJob: false,
    description: ''
})

/** 创建空的教育背景 */
export const createEmptyEducation = (): Education => ({
    id: generateId(),
    school: '',
    degree: '',
    major: '',
    graduationDate: '',
    description: ''
})

/** 创建空的技能 */
export const createEmptySkill = (): Skill => ({
    id: generateId(),
    name: '',
    level: 'intermediate'
})

/** 创建空的简历数据 */
export const createEmptyResumeData = (): ResumeData => ({
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        address: '',
        website: '',
        summary: ''
    },
    workExperiences: [],
    educations: [],
    skills: []
})
