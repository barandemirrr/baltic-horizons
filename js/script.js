/* ==========================================================================
   Nordic & Baltic Explorer - Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Form Input Data Verification & Validation
    const bookingForm = document.getElementById('travelInquiryForm');
    const formFeedback = document.getElementById('formResultAlert');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            const fullName = document.getElementById('fullName');
            const emailInput = document.getElementById('emailAddress');
            const travelDate = document.getElementById('travelDate');
            const travelers = document.getElementById('travelersCount');
            const destination = document.getElementById('destinationSelect');

            // Custom logical checks beyond HTML5 attributes
            let isValid = bookingForm.checkValidity();
            const today = new Date().toISOString().split('T')[0];

            if (travelDate.value && travelDate.value < today) {
                travelDate.setCustomValidity('Please select a future travel date.');
                isValid = false;
            } else {
                travelDate.setCustomValidity('');
            }

            if (fullName.value.trim().length < 3) {
                fullName.setCustomValidity('Name must contain at least 3 characters.');
                isValid = false;
            } else {
                fullName.setCustomValidity('');
            }

            bookingForm.classList.add('was-validated');

            if (isValid) {
                formFeedback.className = 'alert alert-success mt-3';
                formFeedback.innerHTML = `
                    <strong>Inquiry Verified &amp; Submitted!</strong><br>
                    Thank you, <span>${fullName.value.trim()}</span>. Your trip request to 
                    <strong>${destination.value}</strong> for <strong>${travelers.value} traveler(s)</strong> 
                    on <strong>${travelDate.value}</strong> has been validated and recorded.
                `;
                formFeedback.classList.remove('d-none');
                bookingForm.reset();
                bookingForm.classList.remove('was-validated');
            } else {
                formFeedback.className = 'alert alert-danger mt-3';
                formFeedback.textContent = 'Please correct the highlighted fields before submitting the form.';
                formFeedback.classList.remove('d-none');
            }
        });
    }

    // 2. Picture Gallery Pagination Filter
    const pageButtons = document.querySelectorAll('#galleryPagination .page-link');
    const galleryCards = document.querySelectorAll('.gallery-card-col');

    pageButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedPage = btn.getAttribute('data-page');

            document.querySelectorAll('#galleryPagination .page-item').forEach((item) => {
                item.classList.remove('active');
            });
            btn.parentElement.classList.add('active');

            galleryCards.forEach((card) => {
                const cardPage = card.getAttribute('data-gallery-page');
                if (selectedPage === 'all' || cardPage === selectedPage) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Lightbox Modal Preview for Gallery Images
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modalTitle = document.getElementById('galleryModalLabel');
    const modalImg = document.getElementById('galleryModalImage');
    const modalDesc = document.getElementById('galleryModalDesc');

    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.getAttribute('data-title');
            const desc = item.getAttribute('data-desc');
            if (modalTitle && modalImg && modalDesc) {
                modalTitle.textContent = title;
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalDesc.textContent = desc;
                const modal = new bootstrap.Modal(document.getElementById('galleryModal'));
                modal.show();
            }
        });
    });

    // 4. Print Page Helper Button
    const printBtn = document.getElementById('printGuideBtn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
});
