import { AxisResults } from "../screens/Quiz";

const AXIS_INFO = [
  {
    axisType: 1,
    title: "Style de jeu",
    leftLabel: "Joga bonito",
    rightLabel: "Pragmatique",
    leftColor: "#FFE436",
    rightColor: "#1800ad",
    leftAvatar: "/images/9.png",
    rightAvatar: "/images/5.png",
  },
  {
    axisType: 2,
    title: "Ethique du football",
    leftLabel: "Football engagé",
    rightLabel: "Football business",
    leftColor: "#0056F6",
    rightColor: "#c20000",
    leftAvatar: "/images/8.png",
    rightAvatar: "/images/6.png",
  },
  {
    axisType: 3,
    title: "Supportérisme",
    leftLabel: "L'Ultra",
    rightLabel: "Le Consommateur",
    leftColor: "#ff751f",
    rightColor: "#dbbdab",
    leftAvatar: "/images/1.png",
    rightAvatar: "/images/1000006385.png",
  },
  {
    axisType: 4,
    title: "Modernité",
    leftLabel: "L'Ancien",
    rightLabel: "La New Gen",
    leftColor: "#00bf63",
    rightColor: "#f9d538",
    leftAvatar: "/images/10.png",
    rightAvatar: "/images/7.png",
  },
  {
    axisType: 5,
    title: "Régulation du football",
    leftLabel: "Contrôle",
    rightLabel: "Liberté",
    leftColor: "#e2a9f1",
    rightColor: "#7ed957",
    leftAvatar: "/images/4.png",
    rightAvatar: "/images/3.png",
  },
];

const SCALE = 2;
const WIDTH = 600;
const HEADER_HEIGHT = 44;
const AXIS_HEIGHT = 100;
const BORDER = 2;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCircularImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const size = radius * 2 * 1.28;
  ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);

  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function calculatePercentages(results: AxisResults, axisType: number) {
  const axisResult = results[axisType];
  const total = axisResult.left + axisResult.right + axisResult.neutral;

  if (total === 0) {
    return { leftPercent: 0, rightPercent: 0, neutralPercent: 100 };
  }

  return {
    leftPercent: Math.round((axisResult.left / total) * 100),
    rightPercent: Math.round((axisResult.right / total) * 100),
    neutralPercent: Math.round((axisResult.neutral / total) * 100),
  };
}

export async function renderResultsToCanvas(
  results: AxisResults
): Promise<HTMLCanvasElement> {
  const totalHeight =
    HEADER_HEIGHT + AXIS_INFO.length * AXIS_HEIGHT + BORDER * 2;
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = totalHeight * SCALE;

  const ctx = canvas.getContext("2d")!;
  ctx.scale(SCALE, SCALE);

  const avatarPromises = AXIS_INFO.flatMap((axis) => [
    loadImage(axis.leftAvatar),
    loadImage(axis.rightAvatar),
  ]);

  const avatarImages = await Promise.all(avatarPromises);
  const avatars: Record<string, HTMLImageElement> = {};
  AXIS_INFO.forEach((axis, i) => {
    avatars[axis.leftAvatar] = avatarImages[i * 2];
    avatars[axis.rightAvatar] = avatarImages[i * 2 + 1];
  });

  const cornerRadius = 8;
  drawRoundedRect(ctx, 0, 0, WIDTH, totalHeight, cornerRadius);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  drawRoundedRect(ctx, 0, 0, WIDTH, totalHeight, cornerRadius);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = BORDER;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cornerRadius, 0);
  ctx.lineTo(WIDTH - cornerRadius, 0);
  ctx.quadraticCurveTo(WIDTH, 0, WIDTH, cornerRadius);
  ctx.lineTo(WIDTH, HEADER_HEIGHT);
  ctx.lineTo(0, HEADER_HEIGHT);
  ctx.lineTo(0, cornerRadius);
  ctx.quadraticCurveTo(0, 0, cornerRadius, 0);
  ctx.closePath();
  ctx.fillStyle = "#ff0000";
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(0, HEADER_HEIGHT);
  ctx.lineTo(WIDTH, HEADER_HEIGHT);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = BORDER;
  ctx.stroke();

  ctx.font = "bold 16px Inter, Helvetica, Arial, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Footballitique", 16, HEADER_HEIGHT / 2);

  ctx.textAlign = "right";
  ctx.font = "bold 11px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("Footballitique.fr", WIDTH - 16, HEADER_HEIGHT / 2);

  let yOffset = HEADER_HEIGHT;

  AXIS_INFO.forEach((axis, index) => {
    const pct = calculatePercentages(results, axis.axisType);
    const sectionY = yOffset;

    ctx.fillStyle = "#eeeeee";
    ctx.fillRect(BORDER, sectionY, WIDTH - BORDER * 2, AXIS_HEIGHT);

    if (index < AXIS_INFO.length - 1) {
      ctx.beginPath();
      ctx.moveTo(0, sectionY + AXIS_HEIGHT);
      ctx.lineTo(WIDTH, sectionY + AXIS_HEIGHT);
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = BORDER;
      ctx.stroke();
    }

    ctx.font = "800 15px Inter, Helvetica, Arial, sans-serif";
    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(axis.title, WIDTH / 2, sectionY + 18);

    const barY = sectionY + 34;
    const barHeight = 28;
    const avatarRadius = 18;
    const avatarLeftX = 24;
    const avatarRightX = WIDTH - 24;
    const barLeft = avatarLeftX + avatarRadius - 8;
    const barRight = avatarRightX - avatarRadius + 8;
    const barWidth = barRight - barLeft;

    const leftW = (pct.leftPercent / 100) * barWidth;
    const neutralW = (pct.neutralPercent / 100) * barWidth;
    const rightW = (pct.rightPercent / 100) * barWidth;

    if (leftW > 0) {
      ctx.fillStyle = axis.leftColor;
      ctx.fillRect(barLeft, barY, leftW, barHeight);
    }

    if (neutralW > 0) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(barLeft + leftW, barY, neutralW, barHeight);
    }

    if (rightW > 0) {
      ctx.fillStyle = axis.rightColor;
      ctx.fillRect(barLeft + leftW + neutralW, barY, rightW, barHeight);
    }

    ctx.font = "500 10px Inter, Helvetica, Arial, sans-serif";
    ctx.textBaseline = "middle";
    const textY = barY + barHeight / 2;

    if (pct.leftPercent >= 15 && leftW > 30) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText(`${pct.leftPercent}%`, barLeft + leftW / 2, textY);
    }

    if (pct.neutralPercent >= 15 && neutralW > 30) {
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.fillText(
        `${pct.neutralPercent}%`,
        barLeft + leftW + neutralW / 2,
        textY
      );
    }

    if (pct.rightPercent >= 15 && rightW > 30) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText(
        `${pct.rightPercent}%`,
        barLeft + leftW + neutralW + rightW / 2,
        textY
      );
    }

    const avatarCenterY = barY + barHeight / 2;
    drawCircularImage(
      ctx,
      avatars[axis.leftAvatar],
      avatarLeftX,
      avatarCenterY,
      avatarRadius
    );
    drawCircularImage(
      ctx,
      avatars[axis.rightAvatar],
      avatarRightX,
      avatarCenterY,
      avatarRadius
    );

    ctx.font = "italic 500 10px Inter, Helvetica, Arial, sans-serif";
    ctx.fillStyle = "#000000";
    const labelY = sectionY + AXIS_HEIGHT - 12;
    ctx.textAlign = "left";
    ctx.fillText(axis.leftLabel, 12, labelY);
    ctx.textAlign = "right";
    ctx.fillText(axis.rightLabel, WIDTH - 12, labelY);

    yOffset += AXIS_HEIGHT;
  });

  return canvas;
}

export async function downloadCanvasAsImage(
  results: AxisResults
): Promise<boolean> {
  try {
    const canvas = await renderResultsToCanvas(results);

    const blob = await new Promise<Blob>((resolve) => {
      canvas.toBlob((b) => resolve(b!), "image/png");
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "footballitique-resultats.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error("Error downloading image:", error);
    return false;
  }
}
