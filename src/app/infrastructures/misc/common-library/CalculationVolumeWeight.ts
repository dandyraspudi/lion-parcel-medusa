export interface VolumeWeight {
  length: number;
  width: number;
  height: number;
  product: string;
  isConvertToString: boolean;
}

const calculationVolumeWeight = (data: VolumeWeight) => {
  const dimension = data.length * data.width * data.height;
  let volumeWeight: number;

  if (data.product === "LANDPACK" || data.product === "BIGPACK") {
    volumeWeight = dimension / 4000;
  } else if (data.product === "INTERPACK") {
    volumeWeight = dimension / 5000;
  } else {
    volumeWeight = dimension / 6000;
  }

  if (data.isConvertToString) {
    const split = volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }
  return volumeWeight;
};
export default calculationVolumeWeight;
