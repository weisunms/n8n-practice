// @ts-ignore - html2pdf.js 没有 TypeScript 类型定义
import html2pdf from 'html2pdf.js'

/**
 * PDF 生成选项配置
 */
const defaultOptions = {
    margin: 10,
    filename: 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true
    },
    jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
    }
}

/**
 * 将简历预览导出为 PDF 文件
 * @param elementId 要导出的 HTML 元素 ID
 * @param filename 导出的文件名
 */
export async function generatePDF(
    elementId: string = 'resume-content',
    filename: string = 'my-resume.pdf'
): Promise<void> {
    const element = document.getElementById(elementId)

    if (!element) {
        console.error(`找不到元素: ${elementId}`)
        return
    }

    const options = {
        ...defaultOptions,
        filename
    }

    try {
        await html2pdf().set(options).from(element).save()
    } catch (error) {
        console.error('PDF 生成失败:', error)
        throw error
    }
}
