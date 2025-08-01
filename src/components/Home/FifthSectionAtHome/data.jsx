import firstImg from "../../image/imageForFifthSection/david-mihm.jpg";
import secondImg from "../../image/imageForFifthSection/DavidUrbinati.jpg";
import thierdImg from "../../image/imageForFifthSection/nat.jpg";
import fourthImg from "../../image/imageForFifthSection/jold.jpg";
const data = [
  {
    boxId: 1,
    box: {
      Card1: {
        cardId: 1,
        image: firstImg,
        textContent: ` "For all my Freelancer / Small Agency followers, I wish I’d discovered @bonsaiinc long ago - great templated contract"`,
        name: "David Mihm",
        job: "Founder of TidingsCo",
      },
      Card2: {
        cardId: 2,
        image: secondImg,
        textContent: `"@bonsaiinc is probably my all time favorite freelance tool. hands down. the team is super responsive and accessible when i have questions."`,
        name: "David Urbinati",
        job: "Motion design / animation",
      },
    },
  },
  {
    boxId: 2,
    box: {
      Card1: {
        cardId: 3,
        image: thierdImg,
        textContent: `"Anyone doing #freelance work should use @bonsaiinc for contracts/payment. It's amazing and saves boatloads of time."`,
        name: "Nathanael Smith",
        job: "Product Design",
      },
      Card2: {
        cardId: 4,
        image: fourthImg,
        textContent: `"Wow, @bonsaiinc's contracts are completely wonderful. If you freelance you ${(
          <strong>have</strong>
        )} to check it out. Really lovely experience. h/t @hemeon"`,
        name: "Jon Gold",
        job: "Designer and engineer",
      },
    },
  },
];
export default data;
