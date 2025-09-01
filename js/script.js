document.addEventListener('DOMContentLoaded', () => {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    const questionText = question.querySelector('.question-text');

    // Hover effect
    question.addEventListener('mouseenter', () => {
      questionText.style.color = '#ad28eb';
    });

    question.addEventListener('mouseleave', () => {
      const faqItem = question.closest('.faq-item');
      const isActive = faqItem.classList.contains('active');

      // Restore color based on active state
      questionText.style.color = isActive ? 'var(--purple-950)' : 'var(--purple-950)';
    });

    // Click to toggle FAQ
    question.addEventListener('click', () => {
      const faqItem = question.closest('.faq-item');
      const isActive = faqItem.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          const otherText = item.querySelector('.question-text');
          otherText.style.color = 'var(--purple-950)';
          item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isActive) {
        faqItem.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        questionText.style.color = 'var(--purple-950)';
      } else {
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        questionText.style.color = 'var(--purple-950)';
      }
    });
  });
});
