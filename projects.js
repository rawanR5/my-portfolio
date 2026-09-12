// 📝 قائمة المشاريع (اضيفي أي مشروع جديد داخل هذه المصفوفة)
const projectsData = [
    {
        title: "my first data pipeline project",
        description: "Building end-to-end big data pipelines for automated processing, analysis, and report generation",
        tags: ["Python", "SQL", "Pandas", "Pipeline"],
        demoUrl: "#", // ضعي رابط العرض لاحقاً
        githubUrl: "https://github.com/rawanR5" // رابط الكود
    },
    /* 
    👇 لإضافة مشروع جديد مستقبلاً، انسخي السطور التالية وأزيلي // من بدايتها:
    {
        title: "اسم المشروع الثاني",
        description: "وصف مختصر للمشروع وما الذي يفعله...",
        tags: ["HTML", "CSS", "JavaScript"],
        demoUrl: "https://example.com",
        githubUrl: "https://github.com/rawanR5/repo-name"
    },
    */
];

// ⚙️ كود برمجي تلقائي لقراءة المشاريع ورسم الكروت (لا تحتاجين لتعديله)
function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    projectsData.forEach(project => {
        const card = document.createElement('div');
        card.className = 'card';

        const tagsHtml = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        card.innerHTML = `
            <div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
            <div>
                <div class="tags">${tagsHtml}</div>
                <div class="card-links">
                    ${project.demoUrl !== '#' ? `<a href="${project.demoUrl}" target="_blank" class="btn btn-primary">المعاينة</a>` : ''}
                    <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">(GitHub Code)</a>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

// تشغيل الدالة فور تحميل الصفحة
document.addEventListener('DOMContentLoaded', renderProjects);