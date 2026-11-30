import "./WhyJoin.css";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import whyJoinData from "./whyJoinData";

function WhyJoin() {
  return (
    <section className="why-join">

      <Container>

        <SectionHeader
          tag="WHY JOIN US"
          title="Why Build Your Career With CraffixWeb?"
          description="We believe great teams build great products. At CraffixWeb, you'll have opportunities to learn, innovate, collaborate, and grow while working on meaningful projects."
        />

        <div className="why-join-grid">

          {whyJoinData.map((item) => {

            const Icon = item.icon;

            return (

              <div
                className="why-join-card"
                key={item.id}
              >

                <div className="why-join-icon">

                  <Icon />

                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            );

          })}

        </div>

      </Container>

    </section>
  );
}

export default WhyJoin;