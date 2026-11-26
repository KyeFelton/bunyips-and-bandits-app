import { WikiPage } from "../../../components/WikiPage";

const main = (
  <>
    <p>
      Many cultures across the world believe in one or more omnipotent gods who
      reside in the heavens. These deities are often
      credited with shaping the land, guiding mortal destiny, and maintaining
      cosmic balance. Despite the widespread nature of these beliefs, there is
      no definitive evidence that such gods exist. This doesn't mean there is no truth to the religious stories being told, but instead the existence of gods
      remains unknown, and the creation of the world is left open to interpretation.
    </p>
    <p>
      However, there are primordial beings that
      have existed since the earliest ages of the world,
      predating all known civilizations. Each primordial is tied to a specific
      region or natural domain, such as the Rainbow Serpent of Downunda. They
      exhibit powers and abilities far beyond mortal understanding, performing
      acts of magic that appear to defy known principles. While they possess great power, they
      are not omniscient or omnipresent. Their understanding of the world is
      vast but limited to their own domains and purposes.
      They generally do not demand
      worship, issue commandments, or intervene in mortal affairs for moral
      reasons. They are simply neutral forces concerned with
      maintaining balance or a concept within their respective domains.
    </p>
    <p>
      Direct encounters with primordials are rare. Most remain hidden or dormant
      for long periods, emerging only during major world-changing events or
      calamities. When they do act, their influence can alter landscapes, shift
      climates, or disrupt civilizations. As such, primordials are often revered as deities by the local cultures that
      inhabit their regions.
    </p>
    <p>
      For the Game Master, the existence and origins of both the gods and the
      primordials are intentionally ambiguous. Each campaign may choose to treat
      them as literal deities, ancient beings, or forces of nature given form,
      depending on the themes the GM wishes to explore.
    </p>
  </>
);

export function Religion() {
  return <WikiPage title="Religion" main={main} />;
}
