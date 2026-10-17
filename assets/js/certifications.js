/*
  HOW TO ADD A CERTIFICATE
  1. Put the certificate image in assets/img/certificates/ (jpg or png).
  2. Put the issuer logo in assets/img/cert-logos/ (reuse an existing one if the issuer is the same).
  3. Copy one block below, paste it at the end of the list, and edit the text.
  "year" is optional: leave it as "" to hide it.
*/
window.PORTFOLIO_CERTIFICATIONS = [
  {
    id: "light-current",
    title: "Light Current",
    fullTitle: "Light Current Systems Diploma",
    issuer: "Eng. Mohamed Emam",
    year: "2021",
    logo: "assets/img/cert-logos/light-current.svg",
    image: "assets/img/certificates/light-current.jpg"
  },
  {
    id: "shop-drawing",
    title: "Shop Drawing",
    fullTitle: "Shop Drawing Course",
    issuer: "Eng. Mohamed Emam",
    year: "",
    logo: "assets/img/cert-logos/shop-drawing.svg",
    image: "assets/img/certificates/shop-drawing.jpg"
  },
  {
    id: "distribution",
    title: "Distribution",
    fullTitle: "Electrical Distribution Diploma",
    issuer: "Eng. Mohamed Emam",
    year: "2022",
    logo: "assets/img/cert-logos/distribution.svg",
    image: "assets/img/certificates/distribution.jpg"
  },
  {
    id: "power-bi",
    title: "Power BI",
    fullTitle: "Microsoft Power BI",
    issuer: "CLS",
    year: "",
    logo: "assets/img/cert-logos/cls-power-bi.svg",
    image: "assets/img/certificates/power-bi.jpg"
  },
  {
    id: "excel",
    title: "Excel",
    fullTitle: "Microsoft Excel",
    issuer: "CLS",
    year: "",
    logo: "assets/img/cert-logos/cls-excel.svg",
    image: "assets/img/certificates/excel.jpg"
  }
];
