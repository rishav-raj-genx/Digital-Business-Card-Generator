const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");
const bioInput = document.getElementById("bioInput");
const photoInput = document.getElementById("photoInput");
const githubInput = document.getElementById("githubInput");
const linkedinInput = document.getElementById("linkedinInput");
const websiteInput = document.getElementById("websiteInput");

const previewName = document.getElementById("previewName");
const previewRole = document.getElementById("previewRole");
const previewBio = document.getElementById("previewBio");
const profileImage = document.getElementById("profileImage");

const githubLink = document.getElementById("githubLink");
const linkedinLink = document.getElementById("linkedinLink");
const websiteLink = document.getElementById("websiteLink");

const businessCard = document.getElementById("businessCard");
const templateButtons = document.querySelectorAll(".template-btn");

function updatePreview() {
  previewName.textContent = nameInput.value.trim() || "Your Name";
  previewRole.textContent = roleInput.value.trim() || "Your Role";
  previewBio.textContent = bioInput.value.trim() || "Your short bio appears here.";

  updateSocialLink(githubLink, githubInput.value.trim(), "GitHub");
  updateSocialLink(linkedinLink, linkedinInput.value.trim(), "LinkedIn");
  updateSocialLink(websiteLink, websiteInput.value.trim(), "Website");
}

function updateSocialLink(linkElement, value, fallbackText) {
  if (value) {
    linkElement.href = value.startsWith("http") ? value : `https://${value}`;
    linkElement.textContent = fallbackText;
    linkElement.style.display = "inline-block";
  } else {
    linkElement.removeAttribute("href");
    linkElement.textContent = "";
    linkElement.style.display = "none";
  }
}

function setTemplate(templateClass) {
  businessCard.className = `business-card ${templateClass}`;

  templateButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.template === templateClass);
  });
}

nameInput.addEventListener("input", updatePreview);
roleInput.addEventListener("input", updatePreview);
bioInput.addEventListener("input", updatePreview);
githubInput.addEventListener("input", updatePreview);
linkedinInput.addEventListener("input", updatePreview);
websiteInput.addEventListener("input", updatePreview);

photoInput.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    profileImage.src = e.target.result;
  };
  reader.readAsDataURL(file);
});

templateButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setTemplate(btn.dataset.template);
  });
});

document.getElementById("downloadImageBtn").addEventListener("click", () => {
  html2canvas(businessCard, { scale: 2 }).then((canvas) => {
    const link = document.createElement("a");
    link.download = "business-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

document.getElementById("downloadPdfBtn").addEventListener("click", () => {
  html2canvas(businessCard, { scale: 2 }).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save("business-card.pdf");
  });
});

updatePreview();
setTemplate("template-one");