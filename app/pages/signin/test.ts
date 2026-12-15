import { test, equal, session, db } from "@elements/app";
import { signin } from "#app/shared/services/auth";
import { DEMO_PASSWORD } from "./template";

test("signin page", () => {
  test("the demo password signs a demo host in", () => {
    db.query`
      insert into users (email, passwordHash, name, slug)
           values ('demo@example.com', crypt(${DEMO_PASSWORD}, genSalt('bf', 4)), 'Demo Host', 'demo')
    `;
    signin("demo@example.com", DEMO_PASSWORD);
    equal(session.get("userName"), "Demo Host");
  });
});
