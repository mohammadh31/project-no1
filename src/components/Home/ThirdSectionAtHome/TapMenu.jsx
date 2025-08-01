import firstMenuLogo from "../../image/iconsForMenu/proposals icon - green.svg";
import secondMenuLogo from "../../image/iconsForMenu/icon 2.svg";
import thirdMenuLogo from "../../image/iconsForMenu/projects.svg";
import fourthMenuLogo from "../../image/iconsForMenu/icon 4.svg";
import fifthMenuLogo from "../../image/iconsForMenu/icon 5.svg";
import sexthMenuLogo from "../../image/iconsForMenu/icon 6.svg";
import seventhMenuLogo from "../../image/iconsForMenu/icon 7.svg";
import eighthMenuLogo from "../../image/iconsForMenu/dark-forms.svg";
// -------menu image -----------
import accountingImg from "../../image/menuContentImage/Accounting-opt.png";
import conatctImg from "../../image/menuContentImage/Contact-opt.png";
import homeImg from "../../image/menuContentImage/home-forms-opt.png";
import invoiceImg from "../../image/menuContentImage/Invoice-min.png";
import projectsImg from "../../image/menuContentImage/Projects-min.png";
import proposalImg from "../../image/menuContentImage/Proposal-opt.png";
import taskImg from "../../image/menuContentImage/task-management-graphic-opt.png";
import trackImg from "../../image/menuContentImage/Track time-min.png";

const menu = [
  {
    id: 1,
    logo: firstMenuLogo,
    title: "proposals",
    eventKey: "first",
    arrow: "../../image/iconsForMenu/Path.svg",
    content: {
      contentImage: proposalImg,
      heading: "win more work",
      paragrafh:
        "With just a few clicks, you can craft structured proposals with clear estimates to close your deals faster.",
      textLink: "explore proposals",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 2,
    logo: secondMenuLogo,
    title: "contracts",
    eventKey: "second",
    content: {
      contentImage: conatctImg,
      heading: "protect your business",
      paragrafh:
        "Simply answer a few questions to generate an already vetted contract template. Once you hit send, the contract can be e-signed in minutes.",
      textLink: "explore contracts",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 3,
    logo: thirdMenuLogo,
    title: "client CRM",
    eventKey: "third",
    content: {
      contentImage: projectsImg,
      heading: "stay organized",
      paragrafh:
        "Manage your clients and ongoing projects all in one place. Organize all the documents, files and payments together for you and your client.",
      textLink: "explore projects",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 4,
    logo: fourthMenuLogo,
    title: "time tracking",
    eventKey: "fourth",
    content: {
      contentImage: trackImg,
      heading: "keep it simple",
      paragrafh:
        "Easily track the time you're working, automatically populate timesheets and seamlessly switch between your projects for the day.",
      textLink: "explore time tracking",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 5,
    logo: fifthMenuLogo,
    title: "invoices",
    eventKey: "fifth",
    content: {
      contentImage: invoiceImg,
      heading: "get paid faster",
      paragrafh:
        "Create and customize invoices, receive updates about payment timelines, and have automatic payment reminders sent on your behalf.",
      textLink: "explore invoices",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 6,
    logo: sexthMenuLogo,
    title: "task tracking",
    eventKey: "sixth",
    content: {
      contentImage: taskImg,
      heading: "be more effective",
      paragrafh:
        "Give your day more structure with simple task management on your projects. Track time for each task and stay up-to-date.",
      textLink: "explore tasks",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 7,
    logo: seventhMenuLogo,
    title: "accounting & taxes",
    eventKey: "seventh",
    content: {
      contentImage: accountingImg,
      heading: "automate your finances",
      paragrafh:
        "Don't worry about freelance finances when you have automatic expense tracking, income reporting and estimated tax planning.",
      textLink: "EXPLORE ACCOUNTING & TAXES",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
  {
    id: 8,
    logo: eighthMenuLogo,
    title: "forms",
    eventKey: "eighth",
    content: {
      contentImage: homeImg,
      heading: "ask your clients",
      paragrafh:
        "Create your own customized forms and questionnaires for clients and kicking off new projects",
      textLink: "EXPLORE FORMS",
      greenArrow: "../../image/menuContentImage/green_arrow.svg",
    },
  },
];
export default menu;
