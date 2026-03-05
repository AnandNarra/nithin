import { FaWeight, FaBone, FaUserMd } from 'react-icons/fa';

export const services = [
    {
        id: 1,
        title: "Physiotherapy Treatment",
        description: "Personalized physiotherapy to restore movement and function after injury or surgery.",
        icon: FaWeight,
        image: "/src/assets/images/treatments/physio.jpg",
        link: "/services/physiotherapy"
    },
    {
        id: 2,
        title: "Chiropractic Treatment",
        description: "Expert spinal adjustments to alleviate pain and improve nervous system function.",
        icon: FaBone,
        image: "/src/assets/images/treatments/chiro.jpg",
        link: "/services/chiropractic"
    },
    {
        id: 3,
        title: "Osteopathy Treatment",
        description: "Holistic approach focusing on the relationship between structure and function.",
        icon: FaUserMd,
        image: "/src/assets/images/treatments/osteo.jpg",
        link: "/services/osteopathy"
    }
];
