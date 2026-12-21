'use strict';
const workbookSolutions = {
  "1-5-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "以上方孔心为原点，向右、向上为正，左右端孔心分别为（−43，−43）和（52，−27），中间偏左的孔心为（−27 tan30°，−27）。四孔均为 Ø10，上孔另有 Ø20 同心圆。",
        "弧槽中心线 R56，端圆 R6，槽壁半径为 50、62。虚线轮廓两端 R10，对应半径 46、66。自竖直向下的半径分别偏左 15°、偏右 30° 定两端。",
        "外缘下弧 R72，左右端 R12、R16，上端 R13，凹角 R8。用公切线接两侧，检查右侧 75° 与 45° 两条斜线的切点。"
      ],
      "label": "圆弧连接板轮廓",
      "image": "assets/workbook/solutions/details/1-5-2.svg"
    }
  },
  "1-5-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "以 Ø40 孔为基准，左下外弧 R30。竖直直槽宽 16，下端圆心高 40，上端再高 36，总长 52。上端外圆弧 R18。",
        "右侧弧槽的轨迹半径为 45，两端 R6，故两壁为 R39、R51。起点在水平轴，终点在 45° 射线上。外缘用 R56 和 R12，根部接 R8，两侧竖边用 R10 过渡。",
        "修剪时保留圆弧与直线的公共切点，Ø40 孔心、两条槽中心线和 45° 终止半径都要画出。"
      ],
      "label": "直槽与弧槽轮廓",
      "image": "assets/workbook/solutions/details/1-5-3.svg"
    }
  },
  "2-1-3": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-1-3.svg",
      "checks": [
        "B 在 A 的左前下方，C 在 A 的左前上方。所缺的三个投影分别为 a′、b″、c。",
        "a 在 OX 上，故 a″ 在 OZ 上。由 a 的横坐标与 a″ 的高度相交得到 a′。b′ 在 OX 上，故 b″ 落在 OYw 上。",
        "c 的横坐标取自 c′，到 OX 的距离等于 c″ 到 OZ 的距离。按左、前、上为正，从原图读得 A≈(10,0,18)、B≈(18,15,0)、C≈(30,20,30)。"
      ]
    }
  },
  "2-1-4": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-1-4.svg",
      "checks": [
        "a 在 a′ 正下方 20 mm，a″ 在 OYw 轴上、距 O 点 20 mm。b′ 在 b 的同一条竖向投影线上，比 OX 轴高 15 mm。",
        "a′ 在 OX 轴上，所以 A 的高度是零。B 的侧面投影 b″ 与 b′ 等高，到 OZ 的水平距离等于 b 到 OX 的距离。"
      ]
    }
  },
  "2-1-6": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-1-6.svg",
      "checks": [
        "a″ 位于 b″ 的右上方，且与 a′ 等高。",
        "俯视图中 a 比 b 靠前，把两者的纵向间距 Δy 从 b″ 向右量取，再与过 a′ 的水平线相交。侧视的高度差也应等于 a′ 与 b′ 的高度差。"
      ]
    }
  },
  "2-2-1-1": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-1.svg",
      "checks": [
        "正平线 AB。",
        "a、b 到 OX 距离相等，AB 的深度不变。侧面投影 a″b″ 竖直，b″ 高于 a″。正面投影 a′b′ 反映实长。"
      ]
    }
  },
  "2-2-1-2": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-2.svg",
      "checks": [
        "侧平线 CD。",
        "两端的横坐标相等。c″ 在左上、d″ 在右下，侧面斜线反映实长。正面和水平投影都垂直于 OX。"
      ]
    }
  },
  "2-2-1-3": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-3.svg",
      "checks": [
        "侧垂线 EF。",
        "两端的高度和深度都相等，故 e″ 与 f″ 重合。自左向右观察，E 遮住 F，标成 e″(f″)。"
      ]
    }
  },
  "2-2-1-4": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-4.svg",
      "checks": [
        "水平线 GH。",
        "g′h′ 与 g″h″ 都水平，两端等高。由侧视取深度，h 比 g 更靠前。俯视 gh 从左上斜向右下，反映实长。"
      ]
    }
  },
  "2-2-1-5": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-5.svg",
      "checks": [
        "正垂线 KL。",
        "k、l 横坐标相等，k″、l″ 高度相等，因此正面投影积聚成一点。L 比 K 靠前，标成 l′(k′)。"
      ]
    }
  },
  "2-2-1-6": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-1-6.svg",
      "checks": [
        "一般位置直线 MN。",
        "从 M 到 N，横向位置、高度、深度均改变。n″ 在 m″ 的右上方，三面投影都倾斜，且都短于实长。"
      ]
    }
  },
  "2-2-3": {
    "subject": "正平线及其侧面倾角",
    "prompt": "已知正平线 AB，点 B 在点 A 的右上方，γ＝30°，AB＝20 mm。求作 AB 的三面投影。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-3.svg",
      "checks": [
        "b′ 在 a′ 右方 10 mm、上方 10√3 mm。正面投影 a′b′ 的实长为 20 mm，与竖向 OZ 平行线成 30°。",
        "AB 平行 V 面，故深度不变。γ 是直线与 W 面的夹角，横移量为 20 sin 30°，高差为 20 cos 30°。因此 ab 水平、a″b″ 竖直。"
      ]
    }
  },
  "2-2-4": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-2-4.svg",
      "checks": [
        "所求水平线为 AD，交点 D 位于 BC 上，约在从 B 到 C 的 71.8% 处。",
        "过 a′ 作平行于 OX 的直线与 b′c′ 相交于 d′。BC 是侧平线，俯视的 b、d、c 在同一条竖线上，须按 bd/bc＝b′d′/b′c′ 取点。连接 ad 即可。"
      ]
    }
  },
  "2-3-1-1": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 0,
      "explanation": "两条正面投影的斜率相同，两条水平投影的斜率也相同。两直线都有非零的横向分量，同一横移量对应相同的高度变化和深度变化，所以 AB∥CD。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-1-2": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 0,
      "explanation": "水平投影同落在一条平行 OX 的直线上，四个端点等深。两直线在同一个正平面内，正面投影平行，所以空间中也平行。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-1-3": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 2,
      "explanation": "两条侧平线的横坐标不同，不可能相交。由 A 到 B 后移且降低，由 C 到 D 前移且降低，两条侧面投影的斜向相反，所以也不平行。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-1-4": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 2,
      "explanation": "正面交点 a′(c′) 对应 A 与 C，但俯视的 a、c 分离。俯视交点 b(d) 对应 B 与 D，正面 b′、d′ 却分离。两次重影不属于同一空间点。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-1-5": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 2,
      "explanation": "AB 是侧垂线，CD 是侧平线。过正面交点量得从 d′ 向 c′ 约走了 74%，俯视交点从 d 向 c 却只走了约 31%。分点比例不同，因此两投影的交点不对应同一空间点。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-1-6": {
    "quiz": {
      "options": [
        "平行",
        "相交",
        "交叉"
      ],
      "correct": 1,
      "explanation": "CD 垂直于 V 面，正面投影积聚成点 c′(d′)，恰在 a′b′ 上。水平投影 ab 和 cd 在两段内部相交，交点正上方就是该积聚点，所以两线相交。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-3-2": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-3-2.svg",
      "checks": [
        "正面重影处记 e′(f′)，E 在 AB 上、F 在 CD 上。侧面重影处记 m″(n″)，M 在 CD 上、N 在 AB 上。",
        "在正面交点的同一高度，e″ 比 f″ 靠右，表示 E 靠前，挡住 F。在侧面交点的同一高度，m′ 在 n′ 左侧，从左向右看 M 挡住 N。圆括号内是不可见的点。"
      ]
    }
  },
  "2-3-3": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-3-3.svg",
      "checks": [
        "m 与 a、b 重合，n 在 ef 上，约为从 e 到 f 的 40.6% 处。m′ 位于 a′b′ 内，n′ 位于 e′f′ 内。",
        "AB 为铅垂线。过它的水平积聚点作 mn∥cd，定出 n。将 n 投到 e′f′ 得 n′，过 n′ 作平行于 c′d′ 的直线交 a′b′ 于 m′。两面的平行条件同时成立。"
      ]
    }
  },
  "2-3-4": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-3-4.svg",
      "checks": [
        "ef 在 OX 下方 15 mm 且与 OX 平行。按题图字母，e 取在 cd 上，f 取在 ab 上。e′f′ 从左向右上倾斜。",
        "正平线上的各点到 V 面等距。过 e 和 f 分别向正面引投影线，与 c′d′、a′b′ 相交后连接。e′f′ 反映实长，而 ef 仅反映左右间距。"
      ]
    }
  },
  "2-4-1-1": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 3,
      "explanation": "a、b、c 共线，水平投影积聚为一条斜线，正面仍为三角形。该平面垂直 H 面，与 V、W 面都倾斜。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-1-2": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 0,
      "explanation": "a′、b′、c′ 在同一条平行 OX 的直线上，三点等高。水平投影为三角形，反映真实形状和大小。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-1-3": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 6,
      "explanation": "正面和水平投影均为三角形。侧视中 A 与 B 等深，A 与 C 等高，分别形成一条竖直边和一条水平边，第三投影也不积聚，所以该面与三个投影面均倾斜。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-1-4": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 2,
      "explanation": "三点的两组投影都在同一条垂直于 OX 的投影线上，说明三点横坐标相同，平面平行于 W 面，侧面投影反映实形。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-1-5": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 5,
      "explanation": "AB 两端等高又等深，CD 两端也等高、等深。侧面投影中 a″ 与 b″ 重合，c″ 与 d″ 重合，整个梯形积聚为一条斜线，所以该面垂直 W 面。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-1-6": {
    "quiz": {
      "options": [
        "水平面",
        "正平面",
        "侧平面",
        "铅垂面",
        "正垂面",
        "侧垂面",
        "一般位置平面"
      ],
      "correct": 5,
      "explanation": "OZ 左边的带 V 形缺口的轮廓是正面投影，右边的斜线才是侧面投影。上下两条细水平线用来传递高度。侧面投影积聚为斜线，所以是侧垂面。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "2-4-2": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-4-2.svg",
      "checks": [
        "ABC 是一般位置平面，AB 是水平线，AC 是正平线。侧面投影为直角三角形，直角顶点为 a″。",
        "水平投影中延长 ad 交 bc 于 e。按 be/bc＝b′e′/b′c′ 定 e′，连接 a′e′，与过 d 的竖线交于 d′。将 d 的深度与 d′ 的高度合并得 d″。",
        "校核时，d′ 位于 a′b′ 下方，下降量约为 b′c′ 的 39.6%，d″ 位于侧视三角形内部。"
      ]
    }
  },
  "2-4-3": {
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-4-3.svg",
      "checks": [
        "d′ 在 d 的正上方，略高于 b′，明显高于 c′。补上 b′d′、d′c′ 后，正面轮廓按 a′、b′、d′、c′ 的顺序闭合。",
        "按原图顶点排列，四边形的两条对角线是 ad 和 bc。设交点为 k，将 k 投到 b′c′ 得 k′。延长 a′k′ 与过 d 的投影线相交，即得 d′。"
      ]
    }
  },
  "2-4-4": {
    "subject": "由水平边补四边形正面投影",
    "prompt": "已知平面 ABCD 的边 BC 平行于 H 面，完成它的正面投影。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/2-4-4.svg",
      "checks": [
        "b′、c′ 等高，它们的连线位于 OX 上方，低于 a′。正面轮廓依次为 a′b′、b′c′、c′d′、d′a′。",
        "将俯视中的 ad 与 bc 向左延长交于 e。由于两条空间直线共面，e′ 也在 a′d′ 的延长线上。BC 平行 H 面，因此过 e′ 作水平线，与 b、c 的投影线相交便得到 b′、c′。"
      ]
    }
  },
  "3-1-1": {
    "model": "assets/workbook/solutions/projection/3-1-1.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-1-1.svg",
      "checks": [
        "六棱柱的左视外框是矩形，中央有一条竖棱。a 在俯视六边形靠前的水平边上，a″ 落在左视图右边界。",
        "b′、c′ 位于左前侧面。向下引线与俯视左前斜边交于 b、c，它们的连线与该斜边重合。左视图中 b″ 在 c″ 的右上方。"
      ]
    }
  },
  "3-1-2": {
    "model": "assets/workbook/solutions/projection/3-1-2.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-1-2.svg",
      "checks": [
        "左视为三角形，后侧两个底点积聚在同一点。A 落在右前棱面，a′ 在中间棱的右边，a″ 处于左视图的背面，需加括号。",
        "将俯视中的锥顶与 a 相连并延长至右前底边，用同一分点比例求高度。B、C 位于左前面，c 在左前底边上。通过 b′ 作等高线，在俯视中由相应高度的相似三角形截得 b，再连接 bc。"
      ]
    }
  },
  "3-1-3": {
    "model": "assets/workbook/solutions/projection/3-1-3.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-1-3.svg",
      "checks": [
        "俯视外框为与主视等长的矩形，宽度等于圆柱直径。BC 平行圆柱轴线，端视积聚于圆的右上部，俯视 bc 与轴线平行。",
        "a′ 在轴线下方，取端视圆右下方同高的点得到深度。A 在圆柱下半面，俯视被遮挡，写成 (a)。B 比 C 靠近左端，侧视重影处为 b″(c″)。"
      ]
    }
  },
  "3-1-4": {
    "prompt": "补圆锥左视图，求表面上的点 A 和等高圆弧 BC 的另外两面投影。底圆内的已知点为水平投影 a。",
    "model": "assets/workbook/solutions/projection/3-1-4.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-1-4.svg",
      "checks": [
        "圆锥的左视轮廓与主视相同。下方底圆内的已知点按水平投影 a 处理。a′ 在轴线右侧，左视中的 a″ 在背面。",
        "以 a 到圆心的距离 ρ 作辅助圆，A 的高度为 H(1−ρ/R)。b′c′ 等高且在前半锥面，俯视 bc 是从辅助圆左端到最前点的四分之一圆弧。左视 b″c″ 水平。"
      ]
    }
  },
  "3-2-1": {
    "model": "assets/workbook/solutions/projection/3-2-1.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-2-1.svg",
      "checks": [
        "斜截面与四条侧棱相交。俯视截交线为左右不等长、前后对称的四边形，左端距中心更远，右端距中心更近。",
        "前后棱的截点等高，约在原锥高的 60.1%。左视中两点分列中心线两侧。右棱的截点最高，左棱的截点最低，二者同在左视中心线上。"
      ]
    }
  },
  "3-2-2": {
    "model": "assets/workbook/solutions/projection/3-2-2.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-2-2.svg",
      "checks": [
        "截切后左侧是水平截面，右侧保留一小段高出的锥体。俯视中，水平截面的右端由一条沿前后方向的直线封住，右侧仍有棱线伸向底角。",
        "水平截面距底约为原锥高的 39%。在竖直切面处，俯视前后两交点等距分居中心线两边，左视从这两点向上汇至保留的最高点。"
      ]
    }
  },
  "3-2-3": {
    "model": "assets/workbook/solutions/projection/3-2-3.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-2-3.svg",
      "checks": [
        "左视图左右对称，中部高台顶边水平，高台两端分别落在俯视台阶线的两个端点上。高台之下保留一段水平棱。",
        "沿俯视六边形各顶点取深度，左端棱、最前和最后棱的高度分别由主视低端和中间竖棱给出。斜面的边线在左视中分段折转，不能用一根斜线贯穿全宽。"
      ]
    }
  },
  "3-2-4": {
    "model": "assets/workbook/solutions/projection/3-2-4.mesh.json",
    "modelNote": "按题图比例重建，未标注的长度为相对量。",
    "answer": {
      "credit": "按原题投影关系重绘，青绿色标出所求投影",
      "label": "投影参考图",
      "image": "assets/workbook/solutions/projection/3-2-4.svg",
      "checks": [
        "俯视图的外框为长方形。左端斜切面由底部向右升高，因此肩部和上台的起点依次右移，不能把左端画为平齐的通台。",
        "由左视取底座、上台、收腰三个宽度。上台外缘用实线，藏在上台下方的两条收腰棱用虚线。斜切端露出的收腰过渡线须与上台起点相接。"
      ]
    }
  },
  "3-8-1": {
    "model": "assets/workbook/solutions/projection/3-8-1.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧四个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图",
        "第 4 图"
      ],
      "correct": 1,
      "explanation": "第 2 图。俯视后端是平面，前端是半圆柱面。方口在前，左视图右侧出现直边浅缺口。后侧圆孔与竖直圆孔相交形成内部曲线，左视图左侧外轮廓保持平直。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "3-8-2": {
    "model": "assets/workbook/solutions/projection/3-8-2.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧四个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图",
        "第 4 图"
      ],
      "correct": 3,
      "explanation": "第 4 图。俯视后端为圆弧，前端为平面。后端菱形孔与圆柱面的交线在左视图左边形成上下两段相接的曲线，前端外轮廓仍为直线。等径圆孔的内部交线呈斜直线。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "3-8-3": {
    "model": "assets/workbook/solutions/projection/3-8-3.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧四个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图",
        "第 4 图"
      ],
      "correct": 2,
      "explanation": "第 3 图。俯视两条实弦表示上部前后两侧被切去，左视上部剩中间凸台。下部槽在左右方向居中，槽底在左视中被遮挡，外轮廓在下段两侧各略向内收。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "3-8-4": {
    "model": "assets/workbook/solutions/projection/3-8-4.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧三个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图"
      ],
      "correct": 2,
      "explanation": "第 3 图。上方长方体的侧面与外半圆柱面相交于沿柱轴方向的直线，所以凸台下缘在左视中水平。竖孔与内半圆柱面相交形成下凹曲线，位于内部，应画成虚线。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "3-8-5": {
    "model": "assets/workbook/solutions/projection/3-8-5.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧四个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图",
        "第 4 图"
      ],
      "correct": 3,
      "explanation": "第 4 图。俯视竖孔半径大于内拱半径，又小于外拱半径。左视外拱顶出现连续下凹曲线，内拱与竖孔的交线分成左右两支，分别到达底边，不能画成一条贯通的虚弧。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "3-8-6": {
    "model": "assets/workbook/solutions/projection/3-8-6.mesh.json",
    "modelNote": "按原题两面投影的轮廓比例重建，用左视方向核对选项。",
    "prompt": "根据主视图和俯视图，从右侧四个选项中选出正确的左视图。选项从左至右编号。",
    "quiz": {
      "options": [
        "第 1 图",
        "第 2 图",
        "第 3 图",
        "第 4 图"
      ],
      "correct": 3,
      "explanation": "第 4 图。中段半圆槽扩大，左视内台阶的两条竖向虚线一直延伸到顶面。底部竖孔穿出外圆柱面，使下缘中央出现上拱的实线缺口，孔口上方另有一段隐藏弧线。",
      "credit": "根据题图的正投影关系推导。"
    }
  },
  "5-1-1": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 3，补主视图。外轮廓为矩形，底板上缘贯通全宽，两条内竖线分出左右两块斜肋和中间的空档。",
        "左视图里后板前缘与底板上缘组成的 L 形是虚线，说明侧面有整块斜肋遮住它。俯视图中的两条纵边均到前沿，因此两肋一直伸到前沿。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-1.svg",
      "label": "立体图 3 · 补画主视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-1.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-2": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 2，补主视图。底板以上的中央肋由两条竖实线限定，肋顶与后板等高，肋脚落在底板前沿。",
        "与第 1 题相比，已知左视图里的 L 形为实线。从左侧能看到后板与底板的交界，排除靠两侧布置的斜肋。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-2.svg",
      "label": "立体图 2 · 补画主视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-2.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-3": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 6，补左视图。后板顶端向前延伸一段平顶，再斜降到较低的竖直端面，端面下端接底板。",
        "主视图中央短横线给出削斜后的前端高度。俯视图中央短横线定位斜面起点，前沿定位终点，不能把整段肋顶连成一条斜线。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-3.svg",
      "label": "立体图 6 · 补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-3.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-4": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 7，补左视图。中肋的外边是四分之一圆弧，后端与板顶相切，前端与底板前面相切。",
        "主视中肋没有削斜产生的横边，俯视中肋又一直伸到前端。候选图里只有 7 的弧肋同时符合这两点。圆弧半径等于肋从后板前面到前沿的伸出量。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-4.svg",
      "label": "立体图 7 · 补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-4.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-5": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 1，补主视图。在后板上画中央窄肋的两条竖边和低于板顶的短横边，底板上缘横贯全宽。",
        "左视斜线起点低于后板顶，终点在底板前沿以内。俯视中的小矩形没有伸到前缘，它给出这块短斜肋的宽度。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-5.svg",
      "label": "立体图 1 · 补画主视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-5.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-6": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 4，补主视图。中间凸出的直肋与后板等高，两条竖线从板顶到达底板上表面。",
        "俯视图中后板和肋的顶面连成 T 形，交接处没有分界线。左视中肋前端为竖线，因此中间部分是等高直肋。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-6.svg",
      "label": "立体图 4 · 补画主视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-6.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-7": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 5，补左视图。侧面外轮廓为后高前低的台阶，后板前面在侧挡板以下的部分和槽底交线画成虚线。",
        "主视的凹形内轮廓说明底板上有两块等高侧挡板。俯视的两条纵边给出中槽宽度，左侧挡板会挡住槽底。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-7.svg",
      "label": "立体图 5 · 补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-7.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-1-8": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "选立体图 8，补主视图。两条短斜肋靠外侧布置，主视中两肋上缘低于后板顶，两肋内边分别向下接底板上缘。",
        "左视图的斜边上、下端都没有到达外角，故斜肋既低于后板又短于底板。俯视图前端的整条空带说明两肋在前沿以前终止。"
      ],
      "image": "assets/workbook/solutions/combination/5-1-8.svg",
      "label": "立体图 8 · 补画主视图"
    },
    "model": "assets/workbook/solutions/combination/5-1-8.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-1": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。外形以竖直圆筒为主，后侧横孔使外轮廓在孔高处内收，前侧开口从顶端直达横孔，槽底再以曲线接回筒壁。",
        "俯视的两同心圆给出筒壁厚度。前壁两条实线与后壁两条虚线分别对应敞口和横孔。侧视时孔口与圆筒的交线呈曲线，内壁上被挡住的同类交线用虚线。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-1.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-1.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-2": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。中间带耳孔的立板高，前后伸出的半圆支承低，两端等长。内拱顶在左视中投成一条水平虚线。",
        "俯视图把深度分成前伸段、立板厚度、后伸段。左右两个耳孔等高且同向，侧投影重合，只需在立板厚度范围内画一对水平孔壁虚线。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-2.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-2.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-3": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。后侧是窄而高的斜肩投影，向前接圆头立板，再落到前部的底板。底板下方保留错台棱边。",
        "主视圆孔与左下安装孔方向不同。右上耳孔的两条水平虚线只跨过立板厚度，底板安装孔的两条竖虚线只跨过薄底板。左端圆角在侧视中不再画成圆弧。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-3.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-3.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-4": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。圆筒前端伸出底板，圆筒下方只有较薄的斜撑与底座相接。底板下槽顶面在侧视中画水平虚线。",
        "俯视中前伸矩形定出圆筒长度，后方长圆孔的两个半圆端在左视时重合，孔壁为两条短竖虚线。横向圆孔用上下两条虚线表示，不能把筒长取成斜撑厚度。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-4.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-4.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-5": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。后段为半圆顶的侧投影，前段为半圆凸出的侧投影，上面和前端的孔口都会使轮廓局部内收。",
        "主视和俯视各有一个完整圆，分别对应前后轴孔和竖孔。两孔等径且轴线正交，按横孔接入竖孔解释，左视的相贯线出现成对斜虚线。俯视后段没有横孔的孔壁虚线，横孔在竖孔处终止。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-5.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-5.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-5-6": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补俯视图。底板为整矩形，立板上口从后向前由窄变宽，左右两侧各有一道转折，两组槽边关于纵轴对称。",
        "左视图的浅槽底虚线在后，深槽底虚线在前。将虚线交界处转到俯视图，后段取小半圆直径，前段取大半圆直径，两段的槽口都能从上方直接看见。"
      ],
      "image": "assets/workbook/solutions/combination/5-5-6.svg",
      "label": "补画俯视图"
    },
    "model": "assets/workbook/solutions/combination/5-5-6.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-6-7": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补俯视图。外框为矩形，左边斜坡上有对称的梯形槽口，槽底两边平行。右端圆台在俯视中为矩形，内部为左大右小的阶梯孔。",
        "左视梯形上宽下窄，坡面上与两侧槽壁的交线便逐渐展开。主视长横虚线在斜边处结束，该点就是槽底左端。右端用两对平行虚线分别表示大、小孔径，在变径处画出台肩。"
      ],
      "image": "assets/workbook/solutions/combination/5-6-7.svg",
      "label": "补画俯视图"
    },
    "model": "assets/workbook/solutions/combination/5-6-7.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-6-9": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补俯视图。两侧斜撑位于矩形底板边缘，后端为带孔圆头立板，中间另有一块带半圆槽的横板。两板间和横板前方都能看到底板。",
        "左视中两段断开的底面虚线表明有两处空档。后板完整圆孔的孔壁在俯视中画虚线，中间横板的上半部开敞，槽口的两边画实线，二者共用同一中心线。"
      ],
      "image": "assets/workbook/solutions/combination/5-6-9.svg",
      "label": "补画俯视图"
    },
    "model": "assets/workbook/solutions/combination/5-6-9.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-6-10": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。后部较宽的横板与前部窄台的分界线可见。拱顶被竖孔切去一段，左视上缘形成对称的浅凹曲线。",
        "两侧圆孔轴线沿前后方向，左视重合成一对水平虚线，仅覆盖宽板的深度。竖孔中心恰在宽板和窄台交界面上，两条竖虚线跨过底面以上的实体。"
      ],
      "image": "assets/workbook/solutions/combination/5-6-10.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-6-10.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-6-11": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。中央方块投成正方形，朝向观察者的薄耳形成中央竖带，背后的另一只薄耳沿水平方向展开。",
        "左端耳孔沿前后方向，右端耳孔沿上下方向。两孔在左视中分别投成横向和竖向的短虚线，长度由各自薄耳的厚度决定。两孔轴向互相垂直，即使投影中心重合也不能画成同一个圆孔。"
      ],
      "image": "assets/workbook/solutions/combination/5-6-11.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-6-11.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-6-12": {
    "answer": {
      "credit": "按题给投影重建 · 三视图参考",
      "checks": [
        "补左视图。后端拱板最高，前端拱板削去弧顶，前后拱板之间是较低的拱壳和带竖孔的凸台。底座左右耳孔在左视中重合。",
        "主视外弧上的水平弦与俯视前端的窄平面相配，能据此分清前后高度。拱壳外表面与凸台交线可见，竖孔和拱形内壁相交的曲线被挡住。内拱顶沿整个深度画水平虚线。"
      ],
      "image": "assets/workbook/solutions/combination/5-6-12.svg",
      "label": "补画左视图"
    },
    "model": "assets/workbook/solutions/combination/5-6-12.mesh.json",
    "modelNote": "按题图比例重建，用于核对投影关系。未标注的尺寸不作加工依据。"
  },
  "5-7-1": {
    "answer": {
      "credit": "按原题尺寸重建 · 三视图参考",
      "checks": [
        "主视正对长圆口。底板长 224、宽 128、厚 32，前角 R20。两安装孔为 2×Ø25，中心距 174，左右边距各 25。底面宽 86 的槽深 10，左右各留 69。",
        "长圆口内外半径分别为 35、52。下圆心高 112，上圆心高 112＋56＝168。后板外圆弧 R78，厚 28，长圆形壳体向前伸出 72。上凸台 Ø48，顶高 240，侧凸台 Ø50，横向总长 190。",
        "侧孔与顶孔均为 Ø32，前后定位均取距后缘 64。侧孔中心高 140，在左视画同心圆。顶孔在俯视画同心圆。图示内腔按开至后板前面处理，底槽按贯通处理，肋根局部按轴测图连接，这些未明确标注的细节仍需核对。"
      ],
      "image": "assets/workbook/solutions/combination/5-7-1.svg",
      "label": "三视图与尺寸"
    },
    "model": "assets/workbook/solutions/combination/5-7-1.mesh.json",
    "modelNote": "底板、孔组与长圆口按标注建模。腔底取后板前面，底槽取贯通，肋根按示图连接，未标深度须核对。"
  },
  "6-1-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "补左视、右视、仰视、后视。左端是带横向通孔的圆耳，中间立板向后伸，右下叉槽朝右开口。",
        "左视在主视右侧，前方在右。右视在主视左侧，前方在左。仰视与俯视前后对调，后视与主视左右对调，换观察方向后重新判断耳孔、槽底和立板的可见性。"
      ],
      "label": "四个基本视图",
      "image": "assets/workbook/solutions/details/6-1-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-1-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-1-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "A 向画两端为 R5 的双耳法兰，两小孔中心距 26，中间为管口。B 向画底部侧耳的圆头及同心小孔。C 向从下看为四角 R5 的正方形底板，中央管孔和四个角孔均可见。",
        "A、B 分别沿管轴和小耳孔轴投影，C 向由下往上投影。局部视图只保留有关轮廓，在每一图上方写与题面箭头相同的大写字母。"
      ],
      "label": "三处局部视图",
      "image": "assets/workbook/solutions/details/6-1-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-1-2.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-1-3": {
    "answer": {
      "credit": "按题图标记 A、B、C 三个方向。带波浪线的是局部视图，斜视图已旋转摆正。",
      "checks": [
        "右上两孔图按从左往右看标 A，下方两孔局部图从上往下看标 B，右下圆顶图沿斜孔轴从右上往左下看标 C 并附顺时针旋转符号。",
        "字母可另选，但视图上方和投射箭头处须成对。基本视图若严格按投影关系摆放可省标，画在自选位置的局部视图和转正的斜视图要注明方向。"
      ],
      "label": "投射箭头与视图标记",
      "image": "assets/workbook/solutions/details/6-1-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-1-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。斜孔座的弧面按左视轮廓近似，视向标记以参考图为准。"
  },
  "6-3-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "左视沿上下两孔轴线共同所在的平面全剖。上孔穿过后方薄板，下孔画成前大后小的阶梯孔，前侧窄槽与大孔相通。",
        "主视图大孔上方两条竖线对应俯视图前缘的短槽。沿俯视图三条不同深度的横边，依次确定后板、沉孔底面和槽底的位置。剖面线只画在切到的实体上。"
      ],
      "label": "全剖左视对照",
      "image": "assets/workbook/solutions/details/6-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-3-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-3-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "左视全剖后，上缘中间降到圆弧槽最低点，后部矩形开口向下贯通。前凸台的横孔和从顶面钻入的竖孔相交。",
        "先按俯视区分后部开口、后壁和前台厚度。竖孔与横孔在相通处都不能封口，横孔两壁要在竖孔交界处断开。剖切面之后可见的凹槽边仍要画。"
      ],
      "label": "全剖左视对照",
      "image": "assets/workbook/solutions/details/6-3-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-3-2.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-3-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视全剖后，下端阶梯圆套内画贯通孔，孔的上侧沿轴向开键槽。上叉口在宽度中线两侧分成深浅不同的两级。",
        "从左视图把大圆孔、键槽顶和上端半圆凹口最低点分别引到主视。按主视的轴向台阶区分各段长度，孔和槽留白，槽底以下、孔壁以外的截面同向排线。"
      ],
      "label": "主视全剖和左视图",
      "image": "assets/workbook/solutions/details/6-3-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-3-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-3-4": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视以水平中心线分界，上半保留外形，下半剖开。半圆筒内画同心的空腔壁，左伸小圆台的轴孔与空腔连通，下安装耳剖出通孔。",
        "从左视两耳的同心圆确定孔高和壁厚。外形半边省去已被剖视表达的虚线，分界采用细点画线，不另画粗实线封口。"
      ],
      "label": "水平半剖主视图",
      "image": "assets/workbook/solutions/details/6-3-4.svg"
    },
    "model": "assets/workbook/solutions/details/6-3-4.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-4-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视沿箱体中心作全剖，表达下敞的方腔、顶面腰圆通槽和左侧横孔。俯视保留腰圆孔与底板左右相向的开口槽，左视显示侧面圆拱形凸台及其孔。",
        "左视用局部剖或半剖交代前后壁内侧沉孔。孔肩在内壁，顶槽只穿过顶板。虽然侧孔的中心投影重合，各方向的孔不能画成同一直径的贯通圆柱。"
      ],
      "label": "三视与内腔",
      "image": "assets/workbook/solutions/details/6-4-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-4-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-5-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视沿对称轴取右半剖，左半保留外形。中间为上大下小的阶梯孔，上部沿前后方向开槽。左视全剖应同时表示开槽深度、内孔台阶和底面凹台。",
        "标 A—A 经俯视左右中心线，B—B 经前后中心线。纵剖到两侧斜肋时肋留白，剖到柱身和底板时斜线连续。底板上沿的两道侧槽不要与底面凹台合并。"
      ],
      "label": "A—A 半剖、B—B 全剖",
      "image": "assets/workbook/solutions/details/6-5-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-5-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-5-4": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视半剖显示外方内空的壳体、顶面圆台和由上向下缩小的台阶孔。左视全剖经过前面圆孔的轴线和顶孔轴线，前孔与内腔相通。",
        "两端 U 形缺口只切在底板边缘，底板中央下凹。主视中剖与不剖用中心线分开，前孔可见轮廓要保留。分别在俯视图上给出 A—A、B—B 的位置和箭头。"
      ],
      "label": "A—A 半剖、B—B 全剖",
      "image": "assets/workbook/solutions/details/6-5-4.svg"
    },
    "model": "assets/workbook/solutions/details/6-5-4.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-6-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视局部剖开中心锥形过渡孔及一处底板安装孔。俯视在左耳处局部剖开，显示沿前后方向的阶梯孔和靠观察者一侧的大孔口。",
        "轴孔自上而下依次为大圆柱孔、锥孔和小圆柱通孔，三者共轴。波浪线止在实体边界，外轮廓、圆耳和另两个安装孔仍以外形表达。"
      ],
      "label": "主、俯视局部剖开",
      "image": "assets/workbook/solutions/details/6-6-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-6-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-6-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视在顶孔和箱底边缘处作局部剖，露出薄壁箱腔与顶面凸台通孔。俯视在前侧小法兰中部作局部剖，画出横孔与箱内相通。",
        "法兰两只小孔位于中心孔两侧，与底边四个安装孔方向不同。局部剖用波浪线收边，同一箱体剖面线方向一致，不能把底下的敞口补成封闭底板。"
      ],
      "label": "薄壁箱体局部剖视",
      "image": "assets/workbook/solutions/details/6-6-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-6-2.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-6-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "B—B 斜剖的长向取两耳和中心孔心的共线方向。沿该方向截取两只小耳孔及中孔，垂直于它移入前法兰厚度、圆筒深度和后方连接处的台阶。",
        "以两耳孔心的实距定位，不用水平投影长度。按箭头方向将剖面放到题给斜基线上，保留剖面后方可见的底座。中孔在接头处扩径，剖面线在孔口处中断。"
      ],
      "label": "B—B 斜剖展开对照",
      "image": "assets/workbook/solutions/details/6-6-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-6-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-8-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "用相交于中孔轴线的两剖切平面，分别穿过左圆孔和右方孔。把左臂绕中孔转到与右臂共线，得到展开的全剖主视。",
        "左孔至中孔的距离取俯视斜向实距，左臂的长窗留白。右孔剖到方孔对角线，按两对角点取宽。右侧三角肋是纵剖，轮廓保留且不排线。"
      ],
      "label": "旋转全剖与折臂俯视",
      "image": "assets/workbook/solutions/details/6-8-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-8-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-8-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "以公共轴线为转轴，取通过两端不同角度安装孔的相交剖切面，旋转展开为全剖。轴孔贯通，大小两法兰的偏置孔分别在对应盘厚内留空。",
        "先用端视确定两组孔的分布半径，再按轴向图移入端面和孔肩位置。剖到连接肋的纵向时肋不画剖面线。展开的剖视中不画平面交界线。"
      ],
      "label": "双法兰旋转剖视",
      "image": "assets/workbook/solutions/details/6-8-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-8-2.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-8-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "A—A 在端面经过公共轴和三耳法兰上选定的耳孔中心，另一段经过小法兰孔中心，转平后画出轴向的阶梯内腔和两端安装孔。",
        "在端视中画出转折、起止符号及同向箭头，主视上方写 A—A。只旋转被剖到的结构，未剖到的耳不能全部转入同一孔列。"
      ],
      "label": "三耳法兰旋转剖视",
      "image": "assets/workbook/solutions/details/6-8-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-8-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-9-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "移出断面为倒 T 形。下部为宽而薄的底板，正中有一条向上收窄的立肋，两者连成一个截面。",
        "从俯视图截取该站位的总宽及窄肋宽度。由主视斜顶线与剖切位置的交点取实际肋高。整个倒 T 形用同向剖面线，左右圆环和键槽均在截面以外。"
      ],
      "label": "倒 T 形移出断面",
      "image": "assets/workbook/solutions/details/6-9-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-9-1.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-9-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "从左到右分别画带对称铣平面的圆截面、顶部居中开宽 6 的窄槽的圆截面、水平径向通孔穿过的圆截面。",
        "左段交叉细线表示平面。中段引线写的是“槽宽 6”，槽深取主视半圆弧在剖切位置的深度。右段剖切平面经过通孔轴，外圆闭合，孔内形成横向留白带。"
      ],
      "label": "三处移出断面",
      "image": "assets/workbook/solutions/details/6-9-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-9-2.mesh.json",
    "modelNote": "槽宽按题图的 6 mm，未标出的轴段直径和铣平深度按比例估读。"
  },
  "6-9-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "第一处断面为带上方径向小孔的空心圆，孔道与中心孔连通。A—A 处为带轴向内孔和单侧键槽的圆环，键槽向内切深 4 mm。",
        "第一处不能把径向孔画成独立圆。A—A 按箭头自左向右看，前侧键槽转到断面的右侧。槽深从外圆母线量起，轴心孔的直径仍按贯通段取值。"
      ],
      "label": "径向孔和键槽的断面",
      "image": "assets/workbook/solutions/details/6-9-3.svg"
    },
    "model": "assets/workbook/solutions/details/6-9-3.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-9-4": {
    "quiz": {
      "options": [
        "左上图",
        "右上图",
        "左下图",
        "右下图"
      ],
      "correct": 1,
      "explanation": "选右上图。剖切面经过横向通孔和顶端锥形小孔的轴线，回转孔按剖视画法处理，所以保留完整外圆、横孔两条直线和顶部小锥孔。剖面线与原图同向。"
    },
    "model": "assets/workbook/solutions/details/6-9-4.mesh.json",
    "modelNote": "按题图比例重建。图中未注的长度、槽深及相贯细节为估读值，用于核对投影。"
  },
  "6-10-1-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视以竖直轴线分半，右侧剖出 Ø60 圆台、深 20 的 Ø44 内腔、上口宽 26 深 10 的槽和偏置 Ø16 孔。角部安装孔另作局部剖。",
        "俯视外形为 130×70、四角 R15，中部外凸至 Ø80。四个 Ø12 孔按 100×40 孔距定位，各有 Ø22 高 5 的凸台。底面宽 50 的凹台深 5。",
        "左视通过圆台中心全剖，核对底板厚 15、总高 45，纵向肋和偏离剖面的孔按实际位置表示，避免把偏心孔移到主轴。"
      ],
      "label": "半剖、俯视和左视全剖",
      "image": "assets/workbook/solutions/details/6-10-1-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-10-1-2.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。"
  },
  "6-10-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "采用通过 Ø22 竖孔与右端 Ø12 横孔的全剖主视，辅以俯视和左侧 Ø14 孔的局部剖。下部为 Ø48 圆台，底腔 Ø37、深 12，底板厚 6，总高 66。",
        "左侧轴线距主轴 24，顶部盲钻孔与正面 Ø14 孔相交。右支口外径 Ø24，顶部 Ø6 小孔距主轴 18。俯视按 2×Ø8 和 4×Ø8 分组定位，保留圆耳 R6 与主体过渡。",
        "图幅 A3、比例 1∶1。主视中标高度 18、24 和 66，俯视负责孔位和法兰直径，内腔圆角 R2 和外肩 R4 在剖视中标注。"
      ],
      "label": "交叉孔和法兰的剖视",
      "image": "assets/workbook/solutions/details/6-10-2.svg"
    },
    "model": "assets/workbook/solutions/details/6-10-2.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。"
  },
  "6-11-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "采用贯穿左右腔中心的全剖主视、底板俯视和 45° 小耳的 A 向局部视图。底座由相距 60 的两圆心和 R45 端圆弧组成，厚 10，主体高至 50，总高 80。",
        "左腔外 R20、内 R15，接入右侧 Ø60 筒体。上部 Ø40 颈部通 Ø30 孔，法兰厚 10，两个 Ø10 孔中心距 54。外侧三角肋厚 10，纵剖留白。",
        "底板 6×Ø6 通孔带 Ø10 深 4 沉孔，沿 R38 的轨迹定位。小耳按斜向观察画 R12 圆头和 Ø10 孔，加 A 向箭头及旋转标记。"
      ],
      "label": "中心全剖、俯视和 A 向",
      "image": "assets/workbook/solutions/details/6-11-1.svg"
    },
    "model": "assets/workbook/solutions/details/6-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。"
  },
  "6-12-13": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 2,
      "explanation": "沿 A 向正对斜端面看，孔应呈真圆。把倾斜的局部视图转到直立位置需要顺时针旋转 45°，标注 A 时还应写出旋转方向。B 的箭头方向相反，D 缺旋转标记。"
    }
  },
  "6-12-15": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 0,
      "explanation": "B 向从右向左看，主视中小凸耳的孔轴正对观察者，投影成圆。沿俯视图核对前后位置，凸耳从前侧平端伸向后侧圆端，圆端在 B 向图的右边，孔心与其同心。"
    }
  },
  "6-12-16": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 2,
      "explanation": "左端矩形是向左敞开的凹台，小孔贯通凹台底板。剖开后凹台后壁仍可见，底线应跨过孔口上方。右端同心圆对应上大下小的阶梯孔，孔肩后缘也要画通。"
    }
  },
  "6-12-17": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 3,
      "explanation": "直径剖切面经过左边的小孔和中心孔，右侧两个小孔均偏离剖切面。右肋沿长度方向被剖到，保留轮廓且不画剖面线。左后方的斜肋在投影中还露出一条斜边。"
    }
  },
  "6-12-18": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 0,
      "explanation": "右半的纵向肋板留白，筒壁和底板画连续同向剖面线。左半的肋有厚度，肋侧面与圆筒相交的竖线应比圆筒最外侧的轮廓略向轴心偏移。D 把这两条线画在同一直线上，B 又把底板顶边延伸进了剖开的孔中。"
    }
  },
  "6-12-19": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 1,
      "explanation": "俯视中方孔的一条对角线沿视线方向，后侧内棱恰好投影在主视图的对称中心线上。要让这条内棱完整可见，剖开范围须略超过中心线，外形与剖视之间用波浪线分开。"
    }
  },
  "6-12-20": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 2,
      "explanation": "沿支管孔轴核对投影，管内壁应与大孔贯通，剖面线只落在管壁和筒壁上。局部剖分界用波浪线，止于实体轮廓，不能穿过空腔或越出外形。"
    }
  },
  "7-2-1-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "标记为“双头螺柱 GB/T 897 M12×40”。旋入端 bₘ＝12 mm，公称长度 l＝40 mm，总长 52 mm，紧固端螺纹长度 b＝20 mm。",
        "按 GB/T 897 的 M12 列和 l＝40 的行查 b，不能套用六角头螺栓的通式。粗牙螺距 1.75 mm，B 型光杆按螺纹中径约 Ø10.86 画，旋入端长度不计入 l。"
      ],
      "label": "B 型双头螺柱",
      "image": "assets/workbook/solutions/details/7-2-1-1.svg"
    },
    "model": "assets/workbook/solutions/details/7-2-1-1.mesh.json",
    "modelNote": "按 B 型缩径杆绘制，螺纹用外径包络面表示。"
  },
  "7-2-1-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "简化标记为“螺母 GB/T 6170 M24”。螺距 3 mm，对边宽 s＝36 mm，高 m 最大 21.5 mm，对角尺寸 e 最小 39.55 mm。",
        "在端面图标对边和对角，在半剖主视标高度和 M24。按 GB/T 6170—2015，M24 属 B 级，题面给出的 A 级与规格冲突，查表作图按 M24 列。"
      ],
      "label": "六角螺母半剖及端面",
      "image": "assets/workbook/solutions/details/7-2-1-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-2-1-2.mesh.json",
    "modelNote": "M24 六角螺母，内螺纹用小径圆柱表示。"
  },
  "7-2-2-1": {
    "answer": {
      "credit": "按比例画法表示连接，局部倒角和螺母交线简化。",
      "checks": [
        "上下两块都改为光通孔，在孔壁与螺栓杆之间留间隙。补上螺栓的小径细线、螺纹终止线和外露端倒角。",
        "上方依次为垫圈和螺母，下方为螺栓头。两板剖面线反向，螺栓、螺母、垫圈沿轴线剖切时留白。俯视应有垫圈外圆、螺母六角和螺栓端面的粗圆及约 3/4 细圆。"
      ],
      "label": "连接装配主视与俯视",
      "image": "assets/workbook/solutions/details/7-3-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-3-2.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-2-2-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "上件开光通孔并在顶部制圆柱沉孔，螺钉头落在沉孔底面，杆与上件孔壁之间留隙。下件才是内螺纹盲孔。",
        "旋合段按外螺纹画，螺纹终止线画到接合面上方。螺钉末端、内螺纹终止位置和钻孔底分开。俯视中槽口转至约 45°，槽贯穿头部直径。"
      ],
      "label": "螺钉连接的主视与俯视",
      "image": "assets/workbook/solutions/details/7-2-2-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-2-2-2.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-2-2-3": {
    "answer": {
      "credit": "按比例画法表示连接，局部倒角和螺母交线简化。",
      "checks": [
        "把旋入端螺纹终止线移至两件接合面，上件改为光孔，下件画螺纹盲孔。螺柱底端与钻孔锥底间须留出未旋入段。",
        "上件与下件剖面线反向，接触处共用一条边线。上端露出螺母，俯视补垫圈外圆、螺母倒角圆和外螺纹小径细圆。"
      ],
      "label": "连接装配主视与俯视",
      "image": "assets/workbook/solutions/details/7-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/7-3-1.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-3-1": {
    "answer": {
      "credit": "按比例画法表示连接，局部倒角和螺母交线简化。",
      "checks": [
        "取双头螺柱 GB/T 899 M16×40，旋入端长 24 mm，配 M16 的 1 型六角螺母和 16 平垫圈。",
        "GB/T 899 给出 bₘ＝1.5d。公称长度按上件 18、垫圈 3、螺母 14.8 和外露约 4 相加，得 39.8 mm，选 40。下件为铸铁，孔底另留攻丝和钻尖余量。"
      ],
      "label": "连接装配主视与俯视",
      "image": "assets/workbook/solutions/details/7-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/7-3-1.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-3-2": {
    "answer": {
      "credit": "按比例画法表示连接，局部倒角和螺母交线简化。",
      "checks": [
        "选用螺栓 GB/T 5782 M16×80。螺母置于平垫圈上，螺栓头在两板另一侧。",
        "夹紧厚度 28＋28＝56 mm，加垫圈 3、螺母 14.8 及约 4 mm 的外露段，共 77.8 mm，取标准长度 80。实际外露约 6.2 mm，头部厚度不计入公称长度。"
      ],
      "label": "连接装配主视与俯视",
      "image": "assets/workbook/solutions/details/7-3-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-3-2.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-3-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "选用开槽沉头螺钉 GB/T 68 M8×32，头部沉入并与上件表面平齐。以 2∶1 画时，纸上全长为 64 mm，尺寸仍注 32。",
        "铝合金下件按约 2d 取旋入长度 16 mm，加上上件厚 16 mm。沉头螺钉的长度包含头部，俯视槽线与水平线成 45°。"
      ],
      "label": "螺钉连接的主视与俯视",
      "image": "assets/workbook/solutions/details/7-3-3.svg"
    },
    "model": "assets/workbook/solutions/details/7-3-3.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  },
  "7-4-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "销 GB/T 119.1 6×40 沿图示竖直中心线穿过套筒的两壁和中间的轴，两端与套筒外表面基本齐平。",
        "销的两条母线距轴线各 3 mm，端部画倒角。装配纵剖中销不画剖面线，套筒剖面线止于销的外轮廓，轴与套筒的分界线在销内断开。"
      ],
      "label": "圆柱销连接纵剖",
      "image": "assets/workbook/solutions/details/7-4-1.svg"
    },
    "model": "assets/workbook/solutions/details/7-4-1.mesh.json",
    "modelNote": "圆柱销贯穿套筒和轴，装配间隙放大，轴和套筒截断展示。"
  },
  "7-4-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "A 型圆锥销以小端 Ø6 定径，锥度 1∶50。按题图两件合计厚度约 40 mm 选长 40 的示例，简化标记为“销 GB/T 117 A6×40”。",
        "大端直径等于 6＋L/50，L＝40 时为 6.8 mm。两边关于竖轴对称，销纵剖留白，两件剖面线反向。题面只给直径，长度取值需以原纸比例复核。"
      ],
      "label": "A 型圆锥销纵剖",
      "image": "assets/workbook/solutions/details/7-4-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-4-2.mesh.json",
    "modelNote": "按示例长度 40、锥度 1∶50 绘制，两连接件局部截取。"
  },
  "7-4-3-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "Ø40 轴配 A 型普通平键 12×8×40 mm。轴槽宽 12、深 5，轮毂槽宽 12、深 3.3，轴槽两端为 R6。",
        "按轴径大于 38 至 44 的档次查表。轴上从对侧母线量至槽底标 40−5＝35，毂孔从对侧母线量至槽底标 40＋3.3＝43.3。按 1∶2 作图仍标实长。"
      ],
      "label": "平键槽尺寸对照",
      "image": "assets/workbook/solutions/details/7-4-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/7-4-3-1.mesh.json",
    "modelNote": "轴和轮毂沿中心线分开展示，键槽按 Ø40 轴选取，轮齿简化。"
  },
  "7-4-3-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "标记为“键 GB/T 1096 12×8×40”。A—A 断面中键两侧和轴槽、毂槽贴合，底面落在轴槽底，顶面留 0.3 mm 空隙。",
        "键露出轴面 8−5＝3 mm，毂槽深 3.3 mm，差值即顶隙。沿键长剖切时键留白，横断面中键、轴和齿轮用不同方向或间距的剖面线。"
      ],
      "label": "键连接纵剖与横断面",
      "image": "assets/workbook/solutions/details/7-4-3-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-4-3-2.mesh.json",
    "modelNote": "平键 12×8×40，装配顶隙 0.3。齿形与轮缘外径仅作示意。"
  },
  "7-5-1-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "齿顶圆 Ø44，分度圆 Ø40，齿根圆 Ø35。端面上分别画粗实线、细点画线和细实线。轴向剖视中齿根线改用粗实线。",
        "m＝2、z＝20，分度圆直径 mz＝40，齿顶高 2，齿根高 2.5。剖面线止于齿根，轮齿按纵向不剖画。键槽的位置从端面向剖视投影。"
      ],
      "label": "直齿圆柱齿轮两视图",
      "image": "assets/workbook/solutions/details/7-5-1-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-5-1-2.mesh.json",
    "modelNote": "模数 2、齿数 20。齿形按渐开线近似，轮毂孔和键槽仅示意位置。孔径和齿宽请在原纸上量取。"
  },
  "7-5-1-3": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "在端面标齿顶圆 Ø44、轮毂孔径和键槽宽度，在轴向剖视图标齿宽。孔径和齿宽按 1∶1 在原纸上量取。",
        "按实测孔径查平键规格，确定键槽宽度和毂槽深度。从对侧孔壁到槽底的尺寸等于孔径加毂槽深度。标注模数 2、齿数 20，分度圆和齿根圆可由此计算。"
      ],
      "label": "直齿圆柱齿轮两视图",
      "image": "assets/workbook/solutions/details/7-5-1-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-5-1-2.mesh.json",
    "modelNote": "模数 2、齿数 20。齿形按渐开线近似，轮毂孔和键槽仅示意位置。孔径和齿宽请在原纸上量取。"
  },
  "7-5-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "两节圆外切，左图啮合处的两条节线合为一条细点画线。补上大轮轮缘、小轮的齿根线和一侧可见齿顶线，另一侧齿顶线用虚线或省去。",
        "把右图每个齿顶、齿根的高度平移到左图。大轮的孔和腹板按剖切位置留空或剖画，两轮实体的剖面线相反，齿顶与对轮齿根间保留 0.25m 顶隙。"
      ],
      "label": "两齿轮啮合剖视与端面",
      "image": "assets/workbook/solutions/details/7-5-2.svg"
    },
    "model": "assets/workbook/solutions/details/7-5-2.mesh.json",
    "modelNote": "啮合关系示意。两轮模数相同，齿数取 36 和 18，具体齿数及轮宽以原件为准。"
  },
  "7-7-4-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "非螺纹密封的圆柱管外螺纹。大径 20.955 mm，小径 18.631 mm，螺距 1.814 mm，单线，左旋。",
        "G 表示非密封管螺纹，1/2 是尺寸代号，对应每英寸 14 牙，25.4÷14≈1.814 mm。B 指外螺纹公差等级，LH 指左旋。"
      ]
    }
  },
  "7-7-4-2": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "梯形内螺纹，公称直径 20 mm，小径 16 mm，螺距 4 mm，导程 8 mm，双线左旋。",
        "图中标记为 Tr20×8(P4)LH。内螺纹基本小径 D₁＝20−4＝16 mm，线数由导程除以螺距得到，8÷4＝2。"
      ]
    }
  },
  "7-7-5": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "勾选（a）、（b）、（d）。",
        "两节圆必须相切。端面图中两齿顶圆在啮合区可以同时画出，也可以同时省去，齿根圆可省略。（c）在啮合区仅保留了一个齿顶圆，混用了两种表示法。"
      ]
    }
  },
  "7-7-6": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "勾选（a）、（d）、（f）。",
        "外形图的重合节线用粗实线。剖视时改用细点画线，齿根线用粗实线，轮齿纵剖留白。啮合处一方齿顶线画粗实线，另一方可画虚线或省略，仍须留出顶隙。"
      ]
    }
  },
  "8-1-2-3": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 0,
      "explanation": "上偏差写在上方、下偏差写在下方，正值前保留加号。+0.021 和 +0.002 位数一致。除零偏差外，同一尺寸的两项偏差应对齐小数位。"
    }
  },
  "8-1-2-6": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 2,
      "explanation": "轴径同时标公差带代号和偏差时，先在基本尺寸后写轴的公差带代号，再将对应的上下偏差放在括号内。C 把括号和代号的位置弄反了。"
    }
  },
  "8-1-2-7": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correct": 1,
      "explanation": "装配图把孔的公差带代号写在分数线上方，轴的写在下方。读大写字母所代表的孔，再读小写字母所代表的轴，B 的孔、轴顺序颠倒。"
    }
  },
  "8-1-2-8": {
    "quiz": {
      "options": [
        "A",
        "B",
        "C"
      ],
      "correct": 1,
      "explanation": "图 B 用引出线标了 2×30°。非 45° 倒角应分别标注轴向长度和角度，或给出两直角边的长度。A 和 C 的 C2 表示 2 mm 的 45° 倒角。"
    }
  },
  "8-2-3-1": {
    "answer": {
      "credit": "耳板厚 t 和拱部轴向长度 L 按原纸量取。顶高由 R19 确定，不重复标注。",
      "checks": [
        "内圆弧的 13 改成 R13，两端写 2×R8 和 2×Ø8。删去与外圆弧 R19 重复的总高 19，保留两端总长 64 和拱部宽度 36。",
        "两孔与耳端圆弧同心，可用 64−2×8＝48 校核孔中心距。在原纸主视图量耳板厚 t，在俯视图量拱部轴向长度 L，均按 1∶1 量取并取整数。"
      ],
      "label": "拱形盖尺寸改正",
      "image": "assets/workbook/solutions/details/8-2-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/8-2-3-1.mesh.json",
    "modelNote": "按拱部 R19、R13 和总长 64 重建。耳板厚度、拱部轴向长度仅作示意。"
  },
  "8-2-3-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "套筒外圆的 R14 改为 Ø28，侧面过渡弧的 14 改为 R14。划去内孔旁的单箭头标注 15，改标完整孔径 Ød。底板长 38、宽 19、厚 7，立肋厚 8，套筒长 17，两安装孔标 2×Ø8。",
        "套筒轴高可由底面至套筒下缘的 16 加上外圆半径 14 确定，改标轴高后划去 16。保留孔列至后边的 13。内孔直径 d、安装孔中心距、一侧端距和圆角半径按原纸 1∶1 量取并取整数。只标一侧端距，避免形成封闭尺寸链。"
      ],
      "label": "支座尺寸改正对照",
      "image": "assets/workbook/solutions/details/8-2-3-2.svg"
    },
    "model": "assets/workbook/solutions/details/8-2-3-2.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。内孔、安装孔位置及圆角仅作示意，请按原纸量取。"
  },
  "8-3-1": {
    "answer": {
      "credit": "标注按字母对应到各表面，数值为 Ra，单位 μm。",
      "checks": [
        "A 面标不去除材料的 Ra 25。B、C、D、H 面均为 Ra 3.2，E 孔面和 F 面为 Ra 12.5，G 内孔面为 Ra 0.8，其余加工面统一标 Ra 25，单位为 μm。",
        "A 的符号加圆圈，其他指定加工面用带横线的符号。E 指径向小孔内壁，G 指轴向内孔，粗糙度符号从材料外侧指向相应轮廓或尺寸界线。"
      ],
      "label": "表面粗糙度对应位置",
      "image": "assets/workbook/solutions/details/8-3-1.svg"
    },
    "model": "assets/workbook/solutions/details/8-3-1.mesh.json",
    "modelNote": "表面位置示意，字母与题图对应，零件尺寸按图估读。"
  },
  "8-3-2-1": {
    "answer": {
      "credit": "示意图中给出两对配合的位置，极限偏差单位为 mm。",
      "checks": [
        "轴与套标 Ø18 H6/k5，基孔制过渡配合。套孔为 Ø18（+0.011，0），轴为 Ø18（+0.009，+0.001），单位均为 mm。",
        "Ø18 取大于 10 至 18 的尺寸段。最大间隙 18.011−18.001＝0.010 mm，最大过盈 18.009−18.000＝0.009 mm。套的内孔与轴直接相接。"
      ],
      "label": "轴、套与座体的配合关系",
      "image": "assets/workbook/solutions/details/8-3-2-1.svg"
    },
    "model": "assets/workbook/solutions/details/8-3-2-1.mesh.json",
    "modelNote": "轴、套和座体沿同一轴线装配，间隙适当放大。配合性质依据标注的极限偏差判断。"
  },
  "8-3-2-2": {
    "answer": {
      "credit": "示意图中给出两对配合的位置，极限偏差单位为 mm。",
      "checks": [
        "套与座体标 Ø28 H7/g6，基孔制间隙配合。座孔为 Ø28（+0.021，0），套外圆为 Ø28（−0.007，−0.020），单位均为 mm。",
        "套的外圆在这对配合中相当于轴。最小间隙 28.000−27.993＝0.007 mm，最大间隙 28.021−27.980＝0.041 mm。"
      ],
      "label": "轴、套与座体的配合关系",
      "image": "assets/workbook/solutions/details/8-3-2-1.svg"
    },
    "model": "assets/workbook/solutions/details/8-3-2-1.mesh.json",
    "modelNote": "轴、套和座体沿同一轴线装配，间隙适当放大。配合性质依据标注的极限偏差判断。"
  },
  "8-4-3": {
    "answer": {
      "credit": "示意图中给出两对配合的位置，极限偏差单位为 mm。",
      "checks": [
        "内圈配合标 Ø25 H8/h7，外圈配合标 Ø35 H8/t7。前者为最小间隙为零的间隙配合，后者为过盈配合。",
        "Ø25 的孔偏差为 0 至 +0.033，轴为 −0.021 至 0。Ø35 的孔偏差为 0 至 +0.039，套外圆为 +0.048 至 +0.073。两处均按孔在上、轴在下书写，外圈最小过盈 0.009 mm。"
      ],
      "label": "轴、套与座体的配合关系",
      "image": "assets/workbook/solutions/details/8-4-3.svg"
    },
    "model": "assets/workbook/solutions/details/8-4-3.mesh.json",
    "modelNote": "轴、套和座体沿同一轴线装配，间隙适当放大。配合性质依据标注的极限偏差判断。"
  },
  "8-5-1": {
    "answer": {
      "credit": "按原题标注重建 · 零件图参考",
      "label": "叉架剖视与投影",
      "image": "assets/workbook/solutions/parts/8-5-1.svg",
      "checks": [
        "选能同时看清 U 形叉口和主轴孔长度的方向作主剖视。叉顶距轴线 100，叉头总宽 45、横向长 56、高 54，槽宽 25（上偏差 +0.021，下偏差 0）、深 44。两叉臂各厚 10，槽底余厚 10。",
        "轴套长 80，外径 56、通孔 Ø28（上偏差 +0.021，下偏差 0）。在端视图上留 8 宽键槽，槽顶距孔底 33，所以槽顶距孔心 19。两端孔口倒角 C1，外缘倒角 C2。",
        "两侧耳台外径 Ø28，端面间距 76。耳孔按 Ø12（上偏差 +0.027，下偏差 0）、深 14 表达，另有配作的 Ø4 锥销孔。主孔和叉口内侧分别标 Ra 1.6、Ra 6.3。未注圆角 R3，铸件应无铸造缺陷。",
        "原题要求在 A3 图纸上按 1∶1 表达。模型按公称尺寸取形，锥销孔锥度、肋端连接及叉头轴向位置依轴测图作参考。"
      ]
    },
    "model": "assets/workbook/solutions/parts/8-5-1.mesh.json",
    "modelNote": "孔槽按公称尺寸表达，锥销孔以小径示意。叉头轴向位置、加强肋收头依图取形，未注铸造圆角简化。"
  },
  "8-6-1": {
    "answer": {
      "credit": "按原题标注重建 · 零件图参考",
      "label": "箱体剖视与投影",
      "image": "assets/workbook/solutions/parts/8-6-1.svg",
      "checks": [
        "以主孔轴线作纵向全剖，底面为高度基准，主轴高 95。方形端面 120×120，四角 R6，顶部拱形外轮廓 R60。方形端至小端全长 135，端板厚 30，中段长 44，右侧 Ø60 轴套外伸 61。",
        "大端先开 Ø90、深 16，再扩大至 Ø100，腔长 48。Ø60 内凸台左端距小端 75，故伸入大腔 4。Ø40 孔通至内凸台，Ø90 和 Ø40 外孔口均倒 C2.5。顶部 Ø22 凸台轴线距小端 32，顶面比主轴高 40，Ø10 小孔与主孔相通。",
        "底板外形 176×140、厚 10，安装孔中心距 140×104。四处 Ø14 贯通，上端沉孔 Ø28、深 2，外圆角 R18。底部凹槽宽 24，按题注四周壁厚 10。方形端面 4×M10 孔按 90×90 对称定位，螺纹深 8，底孔深 12。",
        "在 A3 图幅按 1∶2 出图。Ø40、Ø90 孔表面取 Ra 3.2，底面、端面与小凸台顶面取 Ra 6.3。未注圆角 R3～R4，螺纹在实体预览中作简化表达。"
      ]
    },
    "model": "assets/workbook/solutions/parts/8-6-1.mesh.json",
    "modelNote": "按题图主要尺寸建模。M10 采用简化孔形，螺纹牙型、铸造过渡圆角和部分退刀细节从略。"
  },
  "8-7-1": {
    "answer": {
      "credit": "按原题标注重建 · 零件图参考",
      "label": "阀体剖视与投影",
      "image": "assets/workbook/solutions/parts/8-7-1.svg",
      "checks": [
        "纵剖面同时经过竖直阀腔和水平支管轴线。总高 76，阀体外径 Ø36，底板厚 8。底面先开 Ø22H8、深 6，再扩大到 Ø26，内腔顶面距底面 46。侧孔 Ø22 的轴高为 32，必须和 Ø26 内腔连通。",
        "顶部外接头标 G3/4，接头段总高 18，退刀槽宽 4、直径 22。孔口 Ø16H8 深 14，以 120° 锥面接 Tr12×2 内螺纹。模型采用光滑包络面，剖视中以细实线区分螺纹的大、小径。",
        "支管外径 Ø32，端面到阀体轴线 45，法兰厚 11。法兰中央取 Ø40，两耳外圆 R10，与中间圆用公切线连接。两孔为 2×Ø7，中心距 52。顶部加强肋厚 6，沿肋纵剖时肋内不画剖面线。",
        "底座外圆 Ø65，四耳 R10，4×Ø7 在 Ø60 分度圆上均布。按 A3、1∶1 出图。未注圆角 R3，铸件不得有砂眼、裂纹等缺陷。"
      ]
    },
    "model": "assets/workbook/solutions/parts/8-7-1.mesh.json",
    "modelNote": "按题图直径、孔距和高度建模。G3/4 与 Tr12×2 以公称轮廓及制图简化线表示，不展开螺旋牙型。铸造圆角简化。"
  },
  "8-8-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "采用一个轴向主视图，配有局部剖视、键槽局部视图、移出断面图和轴端退刀槽的 2∶1 局部放大图。",
        "主视表达各段直径和长度。波浪线内显示键槽、径向盲孔，分离的断面表达槽底与四处铣平，放大图单独交代 R2、C2 和槽宽。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-8-2": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "长度方向以 Ø40 段右端的定位轴肩为主基准，宽、高方向均以输出轴的公共回转轴线为主基准。",
        "从轴肩向左可读 48，向右可读 80 和径向孔的 18。直径尺寸跨轴线给出，中心线在端面投影中对应圆心。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-8-3": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "总体尺寸为 156。定位尺寸为 11、18。定形尺寸为 26、Ø6。",
        "156 是两端面间的全长。11 定键槽右端离轴肩的距离，18 定小孔轴线相对轴肩的位置，26 和 Ø6 分别确定槽长和孔径。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-8-4": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "其余需要去除材料加工的表面统一按 Ra 6.3 μm。图上另标了粗糙度的表面执行各自数值。",
        "括号内的基本符号提示还有个别要求。比如两轴颈另标 Ra 1.6，不能用标题栏处的 6.3 覆盖。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-8-5": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "Ø26 f6 的上偏差为 −0.020 mm，下偏差为 −0.033 mm。最大极限尺寸 25.980 mm，最小极限尺寸 25.967 mm，公差 0.013 mm。",
        "按大于 18 至 30 的轴尺寸段查 f 的上偏差与 IT6。下偏差等于 −0.020−0.013，再分别与 26 相加得到两极限尺寸。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-8-6": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "在原图左下的空十字轴处补 Ø26 圆断面，顶部沿中心开 Ø6、深 3 的径向盲孔，保留钻尖，孔内不画剖面线。",
        "题干写 C—C，主视箭头和留空处印的是 A—A。图上只有这一处指向径向小孔的空断面，按该位置作答。孔轴在剖切平面内，断面按剖视方式画出孔底。"
      ],
      "label": "径向盲孔移出断面",
      "image": "assets/workbook/solutions/details/8-8-6.svg"
    },
    "model": "assets/workbook/solutions/details/8-8-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-9-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "从左端看，最外圈为 Ø132 法兰，近端外圆为 Ø95，内孔为 Ø60。左端六个 M8 均布在 Ø78 圆上。两侧轴向槽宽 16，两槽底相距 85。",
        "按 A—A 断面和通到左端的虚线定位槽口，在外圆两侧断开。孔口画内螺纹小径粗实圆和大径约 3/4 细圆。远端的 M6 孔开向右端，从左看被挡，按题意省略虚线。"
      ],
      "label": "套筒左视图",
      "image": "assets/workbook/solutions/details/8-9-1.svg"
    },
    "model": "assets/workbook/solutions/details/8-9-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-9-2-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "垂直于轴线的孔分两种，一种是 Ø40 圆孔，另一种是四角带 R8 圆角的 36×36 方孔。",
        "在 A—A 处沿两条互相垂直的径向看圆孔，再从中段窗口的正方形轮廓读出圆角。右端两只 Ø10 斜孔不属于这组垂直孔。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-9-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-9-2-2": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "法兰根部有一处环形砂轮越程槽，槽宽 4 mm、槽底 Ø93 mm、圆角 R0.5 mm。",
        "2∶1 放大图是同一圈槽的细节。外圆 Ø95，故单边切深（95−93）÷2＝1 mm，纵剖上下出现的槽口属于同一处。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-9-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-9-2-3": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "右端有 6 个 M6 螺纹孔，按 Ø75 mm 分布圆均布，圆周角间距为 60°。",
        "沿右端引线读 6×M6，轴向螺纹深度 8、钻孔深度 10。Ø75 所指的孔心分布圆决定位置，不能用端面外径或孔深替代。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-9-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-10-3": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "端盖最左侧端面的表面粗糙度为 Ra 1.6 μm。",
        "从 B—B 图左侧 Ø67 凸台端面沿延长线读单独标出的 1.6。该面单独指定，优先于右下角的其余表面要求。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-10-3.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-10-8": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "Ø20 H7 孔的上偏差为 +0.021 mm，下偏差为 0。合格孔径区间为 20.000～20.021 mm。",
        "H 为基准孔，公差带下界在零线上。基本尺寸大于 18 至 30 时 IT7 为 21 μm，换成毫米后加到下偏差上。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-10-3.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-10-9": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "右视图为完整圆形法兰、Ø70 定位外圆、Ø44 凹台、Ø20 中心孔和中心上方 23 mm 的 Ø13 横孔。Ø94 分布圆上有六个均布的 Ø9 孔。",
        "已给左视图一侧的波浪线是局部省略边界，不能把它作为实体切边。右视恢复完整法兰，按 60° 间隔补齐六孔。从右端看 Ø14 沉孔和三只 M6 螺孔在背面，按外形图要求省略。"
      ],
      "label": "端盖右视图",
      "image": "assets/workbook/solutions/details/8-10-9.svg"
    },
    "model": "assets/workbook/solutions/details/8-10-3.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "俯视图采用局部剖视。",
        "在下方的俯视投影中，左右叉头和中部杆身只在需要说明内孔或截面的区域剖开，波浪线以外继续表示外形。画有剖面线的范围不按中心线等分。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "最下方的十字形是杆身的移出断面图。",
        "它画在视图轮廓之外，只画剖切平面截到的材料。竖肋厚 16，交接处以 R4 过渡，不需要画剖切面以后的叉头。"
      ],
      "label": "十字形杆身移出断面",
      "image": "assets/workbook/solutions/details/8-11-2.svg"
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-3": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "长度方向以左端对应 Ø18H7 孔的轴线为主要基准，宽度方向取两叉耳的中间对称面，高度方向取穿过两端孔心的水平对称面。",
        "长度方向的 60±0.1 和 338 同从左孔中心量起。宽度按上下各 52±0.1 对称标出，高度在上方视图中由 50 与 28 的共同中心确定。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-4": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "单独给出数值的表面粗糙度有 3 种，由光滑到粗糙依次为 Ra 0.8、Ra 1.6、Ra 6.3 μm。",
        "右端 Ø35H7 内壁标 0.8，端面等处有 1.6，杆身表面有 6.3。右下角还标有其余表面不去除材料的符号，它没有给出第 4 个 Ra 数值。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-5": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "按问题中的 8×M6↧14 解读，共 8 个公称直径 6 mm 的普通粗牙内螺纹孔，每孔有效螺纹深 14 mm。",
        "8× 表示数量，深度符号后的数字不含钻尖。原图右端引线可读为 8×M6↧5，与题干深度不一致。这里按第 5 问给出的标记释义，两个深度不可混用。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-11-7": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "Ø6H7 孔共 3 个。",
        "左叉头标注 3×Ø6H7 配作。两处来自同一对叉耳上、下对应的横向小孔，另一处位于左端。不能再把另一视图的投影重复计入。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-11-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "采用主视图、俯视图、A 向斜视图和重合断面图。两基本视图还局部剖开了孔和套筒。",
        "A 向垂直于倾斜连接脚，能显示两只 M12 孔的实际孔距。曲臂中部直接画在轮廓内的带剖面线截形是重合断面。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-2": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "Ø20 孔以大套筒轴心为极点，中心距 180 mm、方向角 30°。Ø18 孔中心在主视中向左偏 44 mm，俯视中距前端面 25 mm。",
        "先用中心距和角度定小套筒，再用两个相互垂直的投影定左侧夹紧孔。Ø35 是夹紧面直径，不能用作孔的位置尺寸。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-3": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "两套筒的后端面相差 4.5 mm。",
        "俯视中大套筒后端面到弯臂中面的距离为 22 mm。小套筒长 35 mm，对称分布在中面两侧，所以间距为 22−35÷2。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-4": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "连接脚由相对水平线的 60°、距大孔中心的 55 及轴向位置确定。脚宽 56、高 35、厚 24，局部厚 15，圆角 R14。",
        "在 A 向斜视中补两只 M12 孔，中心距 36，孔列距边 17，侧边另有 3 的台阶。沿脚的法向量取厚度，不能在斜投影中直接量孔距。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-5": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "连接脚距 Ø80 套筒前端面 3 mm，距后端面 41 mm。",
        "沿 A 向从左下看，图中右侧是套筒的前端。尺寸 3 的两条界线分别从前端面和脚侧面引出。套筒全长 100，脚宽 56，后端余量为 100−56−3＝41 mm。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-6": {
    "answer": {
      "credit": "棕色圆点标出在主视投影上的对应位置，垂直于纸面的基准请结合俯视图核对。",
      "checks": [
        "过渡线在弯臂的上、下边靠近 Ø80 大套筒及 Ø45 小套筒的连接处，另有左端夹紧凸台与大套筒连接处。",
        "在圆柱面与弧形臂面理论相交的位置用细实线作短弧，并在两端与粗轮廓线之间留间隙。引出线指向这些短弧，不能指向断面斜线或圆孔中心线。"
      ],
      "label": "弯臂 · 过渡线所在区域",
      "image": "assets/workbook/solutions/details/8-12-6.svg"
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-12-7": {
    "answer": {
      "credit": "棕色圆点标出在主视投影上的对应位置，垂直于纸面的基准请结合俯视图核对。",
      "checks": [
        "长、高方向分别取经过 Ø40H7 大孔轴线的竖直、水平基准平面，宽度方向取 Ø80 套筒端面。",
        "主视以大孔中心为原点读出 44、中心距和角度，俯视以套筒前端面标出 25、50、100。小套筒的轴向位置由后端面的 22 换算。"
      ],
      "label": "弯臂 · 主要基准",
      "image": "assets/workbook/solutions/details/8-12-7.svg"
    },
    "model": "assets/workbook/solutions/details/8-12-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-1": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "共 7 个图形。主视 F—F 为全剖，左视 B—B 为半剖。",
        "按图名逐一数出主、俯、左三图和 A—A、C—C、D—D、E—E 四图。左视以中心线分界，一半表达内部通道，一半保留外形。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-2": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "共有 3 种螺纹规格，分别为 M56×2、M30×2、M20×2。",
        "左侧管端是 M56×2 外螺纹，侧腔上下为 M30×2，顶部为 M20×2。三种均为普通细牙螺纹，末尾的 2 表示螺距 2 mm，同规格在不同位置不重复计种。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-4": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "两块加强肋的厚度均为 8 mm，底板两只 Ø15 安装孔的中心距为 126 mm。",
        "在 A—A 图上分别读纵肋与横肋的两条尺寸线。126 的界线通过两个孔心，156 是底板全长，不能混用。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-5": {
    "answer": {
      "credit": "依据教材题图整理的参考解答",
      "checks": [
        "标有数值的表面中最光滑为 Ra 1.6 μm，最粗糙为 Ra 12.5 μm。",
        "沿 F—F 内孔壁可查到 1.6，底面为 6.3，外螺纹端部和多处端面为 12.5。相同评定条件下 Ra 越小，表面越光滑。"
      ]
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-7": {
    "answer": {
      "credit": "棕色圆点标出在主视投影上的对应位置，垂直于纸面的基准请结合俯视图核对。",
      "checks": [
        "长度基准取顶部 M20×2 孔所在的纵向定位中心平面，宽度基准取主缸孔的轴向对称平面，高度基准取底板安装底面。",
        "在 F—F 上沿 96 和 45 的共同尺寸界线向下引线，在 B—B 上从缸孔中心向侧腔量取 72，在底板下方由同一基面读出 88 与 144。"
      ],
      "label": "左泵缸 · 主要基准",
      "image": "assets/workbook/solutions/details/8-14-7.svg"
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "8-14-10": {
    "answer": {
      "credit": "按 B—B 的转折剖切位置重建。两段剖切高度不同，剖面线在同一铸件上保持同向。",
      "checks": [
        "G—G 为水平阶梯剖视。主缸沿轴剖开，左端依次表达螺纹管口、Ø42H11 和 Ø32H11 两个孔段以及 Ø40 内腔，右端画出封闭端壁。",
        "按 B—B 中的折线换到侧腔高度，截出连接通道和 Ø34 侧腔。投影中不画剖切平面转折的分界线，同一泵体各截面用同向等距剖面线，连续空腔留白。"
      ],
      "label": "G—G 阶梯剖视",
      "image": "assets/workbook/solutions/details/8-14-10.svg"
    },
    "model": "assets/workbook/solutions/details/8-14-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。螺纹采用简化外形，铸件过渡面和未标的铣削细节为示意。"
  },
  "9-2-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 64 页图样编解",
      "checks": [
        "千斤顶以底座、螺套、螺杆和顶垫的公共轴线作主剖视，绞杠横穿螺杆头。底座高 140、底盘 Φ150，螺套凸肩向上，靠台阶承压，M10×12 螺钉防止螺套转动。",
        "螺套的 Φ65 外圆装入底座 Φ65H8 孔。螺杆与螺套以大径 50、小径 42、螺距 8 的方牙螺纹传动。Φ20×300 绞杠穿过 Φ22 横孔。顶垫的内球面与螺杆头的 SR25 球面接触，侧向 M8×12 螺钉伸入颈槽限位，保留顶垫浮动余量。剖视中相邻件换剖面线方向，沿轴线剖到的实心杆和螺钉按外形画。"
      ],
      "image": "assets/workbook/solutions/assembly/jack.svg",
      "label": "千斤顶装配剖视与俯视参考图"
    },
    "model": "assets/workbook/solutions/assembly/jack.mesh.json",
    "modelNote": "按原图主要尺寸装配，内部结构见剖面图。螺纹、倒角及小型紧固件作简化表达，活动件位置为示意。方牙用环形牙截面表达，不模拟旋合运动。"
  },
  "9-3-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 65 页图样编解",
      "checks": [
        "开位时，阀体两侧 G1/2 接口与锥形塞的 Φ15 横孔同轴，塞顶长槽平行于管道。锥塞小端向下装入 1∶7 锥孔，杆部从压盖中心 Φ16 孔伸出。",
        "从锥塞大端往上依次是 16 号平垫圈、压紧后约高 12 mm 的填料和压盖。压盖凸台与阀体配合为 Φ35 H8/f7，两枚 M10×25 螺钉穿过相距 54 的 Φ11 通孔。俯视补出压盖两侧斜边及塞顶方向槽。锥塞转过 90° 时横孔与管道垂直，通道关闭。"
      ],
      "image": "assets/workbook/solutions/assembly/plug.svg",
      "label": "旋塞装配剖视与俯视参考图"
    },
    "model": "assets/workbook/solutions/assembly/plug.mesh.json",
    "modelNote": "按原图主要尺寸装配，内部结构见剖面图。螺纹、倒角及小型紧固件作简化表达，活动件位置为示意。"
  },
  "9-4-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 66–67 页图样编解",
      "checks": [
        "回油阀按常闭状态作纵剖。阀门 2 杯口向上，下端坐在阀体 1 的中间阀座上。弹簧 13 下端放在杯内，上端抵住弹簧垫 10，调节螺杆 9 经阀盖 11 向下压弹簧垫。",
        "阀盖与阀体间夹纸垫 12，在 Φ112 分度圆上用四组 M12×35 螺柱 3、螺母 4、垫圈 5 紧固。螺杆采用 M16，调好后以螺母 8 锁住，再装罩子 7 和螺钉 6。右侧入口与底口连通，超压时阀门上移，油越过阀座流向左侧回油口。阀门壁的 2×Φ8 泄油孔与底部 M12 拆卸孔应分开表达。"
      ],
      "image": "assets/workbook/solutions/assembly/relief.svg",
      "label": "回油阀装配剖视与俯视参考图"
    },
    "model": "assets/workbook/solutions/assembly/relief.mesh.json",
    "modelNote": "按原图主要尺寸装配，内部结构见剖面图。螺纹、倒角及小型紧固件作简化表达，活动件位置为示意。弹簧按安装长度绘制。"
  },
  "9-6-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 68–69 页图样编解",
      "checks": [
        "手压阀按松手截止状态画纵剖。法兰 1 经橡胶垫片 2 与阀体 3 用 M42×3 连接，弹簧 4 支承在法兰和阀瓣 5 之间，使阀瓣向上贴住阀座。",
        "阀瓣杆穿过 Φ10H9 导向孔，配合轴段为 Φ10h8。填料 7 由压盖 8 和 M30×2 盖螺母 9 压紧。托架 6 用 M8×20 螺钉固定，手柄 11 装在叉口内，用轴 10 和两端开口销限位。下压手柄时阀瓣下移，底部通道与侧向 G3/4 接口接通。俯视标出法兰 Φ130 及 Φ100 分度圆上的 4×Φ12 孔。"
      ],
      "image": "assets/workbook/solutions/assembly/press.svg",
      "label": "手压阀装配剖视与俯视参考图"
    },
    "model": "assets/workbook/solutions/assembly/press.mesh.json",
    "modelNote": "按原图主要尺寸装配，内部结构见剖面图。螺纹、倒角及小型紧固件作简化表达，活动件位置为示意。弹簧按安装长度绘制。"
  },
  "9-8-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "主视图采用全剖视图，左视图采用局部剖视图，俯视图是局部视图。",
        "主视沿中心轴剖开两侧，轴、销和螺母按纵向不剖画。左视的剖与未剖部分以波浪线分界。俯视省去上部重复轮廓，保留钻套、定位销和开口垫圈的相对方位。"
      ]
    }
  },
  "9-8-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "件 2 与件 3 为过渡配合，件 4 与件 7 为间隙配合。",
        "钻模板孔与钻套外圆标注为 Φ10 H7/n6，装入时可能出现小间隙或小过盈。轴与衬套内孔标注为 Φ22 H7/h7，孔的下偏差与轴的上偏差都为零，最小间隙为零，模板能沿轴拆装。"
      ]
    }
  },
  "9-8-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "依次填 6、5、2。松开特制螺母 6，抽出开口垫圈 5，取下钻模板 2。",
        "垫圈可沿开口方向横向抽出。解除压紧后，沿轴 4 向上移开带钻套和衬套的模板，再从底座的定位外圆上取出工件。轴下端的螺母 9 留在原位。"
      ]
    }
  },
  "9-8-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "一次装夹可钻 3 个 Φ7 孔。",
        "明细栏中钻套 3 的数量是 3，俯视图在钻套内孔处标出 3×Φ7。图中只画出局部，不能按可见的一个钻套计数。"
      ]
    }
  },
  "9-8-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "细双点画线表示装在钻模上的待加工工件。",
        "沿线可追到套在底座 Φ66h6 定位外圆上的筒壁及其下端翻边。工件用于说明装夹位置，不列入钻模本身的零件明细。"
      ]
    }
  },
  "9-8-6": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "钻模外包尺寸为 Φ86 × 73 mm，即长、宽、高分别是 86、86、73 mm。",
        "最大外径取底座下缘的 Φ86，高度取底面至轴上端的 73。Φ74 是钻模板外径，Φ66h6 是工件定位面直径。"
      ]
    }
  },
  "9-8-7": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "与底座 1 直接相邻的编号零件为 4、8、9。",
        "轴 4 穿过底座的中心孔，销 8 插在偏心销孔中，六角螺母 9 在底座内腔顶面抵紧。双点画线所示工件不属于明细栏的编号零件。"
      ]
    }
  },
  "9-8-8": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "钻套 3 确定钻头位置并导向，衬套 7 使钻模板沿轴 4 准确定位、便于反复拆装。",
        "钻头通过钻套的 Φ7 孔，钻削时由钻套承受摩擦。衬套外圆装入模板，内孔与轴形成 Φ22 H7/h7 配合，可减轻模板中心孔的磨损。"
      ]
    }
  },
  "9-8-9": {
    "answer": {
      "credit": "知绘 · 依据习题集第 70 页图样编解",
      "checks": [
        "件 1 为 HT150 底座，画轴向全剖和俯视。件 2 为 40 钢钻模板，画过钻套孔和中心孔的剖视及完整俯视。",
        "底座保留 Φ86 底盘、Φ66h6 定位外圆、下开口内腔、Φ14H7 中心孔和销 8 的孔。钻模板外圆 Φ74，衬套座孔 Φ26H7。在 Φ55±0.02 分度圆上画 3 个 Φ10H7 钻套座孔，另画偏心定位销孔。Φ7 是钻套内孔，拆去钻套后应露出 Φ10 的孔壁。"
      ],
      "image": "assets/workbook/solutions/assembly/drill.svg",
      "label": "钻模拆画与剖面参考图"
    },
    "model": "assets/workbook/solutions/assembly/drill.mesh.json",
    "modelNote": "仅展示本题指定拆画件。配合尺寸按题图标注，未注长度、倒角和局部轮廓按图估读，螺纹采用简化画法。"
  },
  "9-9-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "蝶阀共 13 种零件，标准件有 5 种。",
        "按明细栏不同序号统计。标准件为铆钉 4、螺钉 6、半圆键 8、螺母 9 和螺钉 12。两种螺钉规格和标准号不同，各算一种，同规格的多件只计一次。"
      ]
    }
  },
  "9-9-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "共 3 个图形。主视图为局部剖，左视图 A—A 为全剖，俯视图 B—B 以全剖配合局部剖。",
        "主视在阀体上端和铆接处局部剖开。A—A 穿过阀杆，显示上下轴颈和阀门。B—B 横切阀盖，画出齿杆、齿轮及导向槽的内部关系，齿杆局部再剖开。"
      ]
    }
  },
  "9-9-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "齿杆 13 只作往复直线移动。阀门 2 与阀杆 3 用两枚铆钉 4 铆接。",
        "螺钉 12 伸入齿杆的纵槽，限制齿杆绕自身轴线转动。齿杆推动齿轮 10，半圆键 8 把扭矩传给阀杆，阀门随杆转动。"
      ]
    }
  },
  "9-9-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "配合尺寸为 Φ30 H7/h6，按基孔制填写，属间隙配合。",
        "阀体 1 的孔采用 H7，阀盖 11 的定位外圆采用 h6。孔最小尺寸和轴最大尺寸都是 30 mm，最小间隙为零。H 与 h 同时出现时，也满足基轴制的基准条件。"
      ]
    }
  },
  "9-9-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "性能规格尺寸为通道直径 Φ55。安装尺寸为 2×Φ12 和孔中心距 92 mm。",
        "Φ55 控制介质流通截面。两个安装耳的孔径决定紧固件可穿过的大小，92 决定安装孔在配接件上的位置。158 和 140 属于整机外形尺寸。"
      ]
    }
  },
  "9-9-6": {
    "answer": {
      "credit": "知绘 · 依据习题集第 71 页图样编解",
      "checks": [
        "阀体 1 为 HT200 铸件。以 Φ55 流道的端面为主视，用过阀杆轴线的 A—A 剖视表达上下支承孔，俯视补出顶面孔位。",
        "保留宽 64 的阀体、两侧安装耳、中心距 92 的 2×Φ12 孔。上下 Φ16H8 支承孔应同轴，下端保留盲孔底，上端留 Φ30H7 定位座孔。顶面按 Φ40 分度圆布置 3 个 M5 螺孔。拆去阀门、阀杆、阀盖和垫片，孔内不画轴或配合代号的轴公差带。"
      ],
      "image": "assets/workbook/solutions/assembly/butterfly.svg",
      "label": "蝶阀拆画与剖面参考图"
    },
    "model": "assets/workbook/solutions/assembly/butterfly.mesh.json",
    "modelNote": "仅展示本题指定拆画件。配合尺寸按题图标注，未注长度、倒角和局部轮廓按图估读，螺纹采用简化画法。"
  },
  "9-10-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "主视采用局部剖视，表达钳座、螺杆、滑块和销的装配关系。俯视 A—A 和左视采用全剖视，左视还用断开画法。",
        "主视剖开钳座上端的方牙螺孔、滑块销孔和右侧安装孔。A—A 横向剖出两根销与螺杆环槽的位置，左视纵剖通过螺杆轴线，手柄杆中段用断裂边界缩短。"
      ]
    }
  },
  "9-10-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "放大图给出方牙螺纹的牙型和尺寸。大径 24、小径 20、螺距 4、牙厚 2、牙高 2，单位均为 mm。",
        "放大比例 2∶1 不改变标注值。沿轴向相邻同侧牙面相距 4，单个矩形牙宽为 2，径向牙高由 (24−20)÷2 得 2。"
      ]
    }
  },
  "9-10-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "螺杆 2 与滑块 6 用圆柱销 5 连接，套圈 3 与手柄杆 4 采用铆接。",
        "两根 Φ4×45 销卡进螺杆下端的环槽，限制轴向脱出，并允许螺杆相对滑块转动。手柄杆左端穿过套圈后铆大，挡住套圈。"
      ]
    }
  },
  "9-10-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "滑块 6 沿钳座作上下直线运动，工作行程为 50 mm。",
        "钳座上的方牙内螺纹使螺杆边转边升降，两侧导向面约束滑块转动。整机最高 260、最低 210，二者相减得 50 mm。"
      ]
    }
  },
  "9-10-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "件 1 钳座与件 2 螺杆上有相配的矩形螺纹，又称方牙螺纹。",
        "钳座横梁中心为内螺纹，螺杆外周为外螺纹。放大图中牙顶和牙底平行、两侧牙面平行，图上标为方牙 24×4。"
      ]
    }
  },
  "9-10-6": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "按图示位置，外形尺寸为 190 × 250 × (210～260) mm。",
        "主视给出底座全长 190 和总高范围。左视中手柄两端最远距离是 250，决定该方向的最大外廓。45 只表示钳座厚度。"
      ]
    }
  },
  "9-10-7": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "安装尺寸为 2×Φ18，孔中心距 150 mm。",
        "两个孔沿钳座长度方向布置，孔心在底座宽度中线上。由底座总长 190 算得左右孔中心距相应端面各 (190−150)÷2＝20 mm。"
      ]
    }
  },
  "9-10-8": {
    "answer": {
      "credit": "知绘 · 依据习题集第 72 页图样编解",
      "checks": [
        "① 对应滑块 6 的下钳口，② 对应钳座 1 的固定钳口。",
        "把左视两小段的水平边投向主视 V 形开口。上段衔接滑块底部的斜面，下段衔接钳座 V 形槽的斜面。识别时要沿轮廓追到所属实体。"
      ]
    }
  },
  "9-11-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "采用主视图和俯视图。主视用局部剖保留手柄 9、压盖螺母 11、阀盖 5 等零件的外形。俯视是局部视图，折断处分别是手柄 9 和套头 12。",
        "主视在阀盖和螺母处用波浪线分隔内外形，侧面套头同时露出内孔与外部沟槽。俯视省去手柄右半段和套头的远端，仍可读出扳手面和相对方位。"
      ]
    }
  },
  "9-11-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "填料压盖 8 压紧填料 7，起密封、防止介质沿轴外泄的作用。",
        "压盖螺母 11 旋进后向压盖 8 施力。压盖把石棉填料压向垫环 6，使填料贴紧轴和填料腔壁。"
      ]
    }
  },
  "9-11-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "直接与阀盖 5 螺纹连接的是阀体 1、轴 2 和压盖螺母 11。",
        "从下到上依次可读出 M24×2、M12、M30×2 三处螺纹。紧定螺钉 3 旋入阀体，端部抵紧阀盖，螺纹副在 3 与 1 之间。"
      ]
    }
  },
  "9-11-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "先旋松紧定螺钉 3，再旋下阀盖 5，连同轴一起从阀体中取出。要单独取出轴，还要卸下螺母 10 和手柄 9，松开压盖螺母 11。",
        "螺钉 3 从侧面锁住阀盖。阀针上方的凸肩大于阀盖中心孔，解除上端手柄和填料的约束后，沿 M12 螺纹把轴从阀盖下端旋出，避免用力硬拔。"
      ]
    }
  },
  "9-11-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "旋转手柄 9，使轴 2 升降，最大行程为 8 mm。",
        "轴上的 M12 螺纹与阀盖啮合，把转动变成轴向位移。针尖上升时锥隙增大，下降时锥隙减小。两极限总高之差为 159−151＝8 mm。"
      ]
    }
  },
  "9-11-6": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "按图上标注计有 6 处装配尺寸。外形标注有 100、151～159、36×36 和侧向伸出量 68。性能、规格看 Φ10 通道及 G1/2A 接口。",
        "两处 Φ18 H9/f8 分别位于填料腔上、下端，另有 M30×2、M12、M24×2、M18×1 四处螺纹配合。手柄长 100，阀体横截面 36×36。侧口外径 Φ14，中心距底面 44。按手柄图示方位，左右总跨距为 100÷2＋68＝118 mm。"
      ]
    }
  },
  "9-11-7": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "G1/2A 表示非螺纹密封的圆柱管外螺纹，尺寸代号为 1/2，外螺纹公差等级为 A 级，右旋。",
        "G 表示这类管螺纹，牙型角为 55°。1/2 是管螺纹的尺寸代号，不能直接换算为螺纹大径 12.7 mm。A 级标记写在外螺纹代号后。"
      ]
    }
  },
  "9-11-8": {
    "answer": {
      "credit": "知绘 · 依据习题集第 73 页图样编解",
      "checks": [
        "件 2 为 3Cr13 针轴，保留上端 M6、手柄连接段、中部 M12 外螺纹及下部带肩锥针。件 5 为 2Cr18Ni9Ti 阀盖，采用轴向全剖并配端视。",
        "轴的 M12 外螺纹取 5g。阀盖内画 M12-6H 和 Φ18H9 填料腔，外画上端 M30×2-5h、下端 M24×2-5h 和中部扳手面。上端 Φ18f8 的压盖和下端垫环均为独立件，拆画时不并入阀盖。"
      ],
      "image": "assets/workbook/solutions/assembly/needle.svg",
      "label": "针型阀拆画与剖面参考图"
    },
    "model": "assets/workbook/solutions/assembly/needle.mesh.json",
    "modelNote": "仅展示本题指定拆画件。配合尺寸按题图标注，未注长度、倒角和局部轮廓按图估读，螺纹采用简化画法。"
  },
  "9-12-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 74 页图样编解",
      "checks": [
        "装配体名为微动机构，共 13 种零件。按明细表中列出标准代号的零件计，标准件为 4 种。",
        "件 2、4、7、11 分别是 M5×8、M3×8、M6×8、M3×12 螺钉。图中件 12 上另有固定螺钉孔，明细栏将键及垫圈单列且未列标准号。"
      ]
    }
  },
  "9-12-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 74 页图样编解",
      "checks": [
        "外形为长 190～210、最大宽 68、总高 70 mm，调节行程 20 mm。安装孔为 4×Φ7、沉孔 Φ12，孔距 82×22 mm。8 H9/h9 为基轴制间隙配合，件 9 与 10 为基孔制间隙配合。",
        "手轮 Φ68，轴线高 36，最高点为 36＋34＝70。底座宽 38。键宽以 h9 为基准，H9 与 h9 的最小间隙为零。导套孔与导杆为 Φ20 H8/f7，留出轴向滑动间隙。"
      ]
    }
  },
  "9-12-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 74 页图样编解",
      "checks": [
        "主视图采用全剖和局部剖，左视 A—A 采用半剖。俯视 C—C 表达支座 8 的底部和安装孔结构。B—B 是移出断面图。",
        "纵剖看螺杆、轴套和导杆，导杆右端局部剖出横向螺孔。A—A 用一半表示手轮外形，另一半表示套杆及支座。B—B 只保留切面，能读出导向键、键槽和固定螺钉的相对位置。"
      ]
    }
  },
  "9-12-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 74 页图样编解",
      "checks": [
        "M12 为普通粗牙螺纹，公称直径 12 mm，右旋。",
        "M 表示 60° 牙型的普通螺纹。省略螺距时取标准粗牙螺距，此处为 1.75 mm。左旋要另标 LH，图中未标。"
      ]
    }
  },
  "9-12-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 74 页图样编解",
      "checks": [
        "件 5 轴套、件 6 螺杆、件 10 导杆均为 45 钢。轴套画剖视和大端端视，螺杆画阶梯轴，导杆以纵剖配键槽断面表达。",
        "轴套中心孔取 Φ8H8，大端铣平并保留紧定结构。螺杆左段取 Φ8h9，画手轮紧定位置、中间止推凸肩和右端 M12 外螺纹。导杆外圆取 Φ20f7，左端为 M12 轴向盲螺孔，右端为横向 M10-7H，底部保留键座及 M3 螺孔。原题要求 1∶1，屏幕示意不可直接量作零件尺寸。"
      ],
      "image": "assets/workbook/solutions/assembly/adjust.svg",
      "label": "微动机构拆画与剖面参考图"
    },
    "model": "assets/workbook/solutions/assembly/adjust.mesh.json",
    "modelNote": "仅展示本题指定拆画件。配合尺寸按题图标注，未注长度、倒角和局部轮廓按图估读，螺纹采用简化画法。"
  },
  "9-13-1": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "齿轮油泵共 9 种、14 个零件，其中标准件 1 种、6 个，为 GB/T 70.1—2000 内六角圆柱头螺钉 M6×16。",
        "明细表序号 1～9 共有 9 行。件 2 数量为 6，其余 8 行各 1 件，所以总件数为 6＋8＝14。"
      ]
    }
  },
  "9-13-2": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "共 4 个图形。主视采用全剖和局部剖，左视采用拆卸画法，并有 2 处局部剖视。A 和件 9 的 B 均为局部视图。",
        "主视纵剖泵体，并在主动齿轮轴处局部剖开。左视右半部假想拆去部分泵盖，露出两齿轮及螺钉截面，油口和底脚孔处另作局部剖。A 看底脚安装孔，B 单看压紧螺母的槽形。"
      ]
    }
  },
  "9-13-3": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "Φ15 H7/f6 为配合尺寸，65 为主动轴中心高，属安装定位尺寸。70 为安装孔距，G3/8 为油口连接规格，110、86、96 为外形尺寸。",
        "Φ15 的公差带组合限定转动副。65 以底面为基准决定与驱动轴对中位置，70 决定固定孔位置。G3/8 决定所接管件的规格，外包长、宽、高分别取 110、86、96 mm。"
      ]
    }
  },
  "9-13-4": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "Φ35 是基本尺寸，H7 是孔公差带代号，f6 是轴公差带代号。Φ35 H7/f6 属基孔制间隙配合，Φ14 H7/p6 属基孔制过盈配合。",
        "两处用孔的 H 带作基准。f 带在零线以下，配合后留间隙。p 带在零线上方，图中的 Φ14 轴端需压入泵体，固定从动轴。"
      ]
    }
  },
  "9-13-5": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "垫片 7 用工业用纸，填料 8 用毛毡，二者都起密封防漏作用。从动齿轮 5 的上下小通孔用于引油润滑。",
        "纸垫密封泵盖与泵体接合面，毛毡由压紧螺母挤压，密封主动轴伸出处。小通孔把油引到从动齿轮内孔与轴 4 之间，减轻滑动磨损。"
      ]
    }
  },
  "9-13-6": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "G 表示非螺纹密封的圆柱管螺纹，3/8 为管螺纹的尺寸代号。",
        "图中标注指向泵体油口的内螺纹。G 螺纹牙型角 55°，采用另外的密封面或密封件防漏。3/8 不等于实际螺纹大径。"
      ]
    }
  },
  "9-13-7": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "泵盖 3 与泵体 1 用螺钉连接，泵体 1 与压紧螺母 9 直接用螺纹连接。",
        "六枚 M6×16 螺钉穿过泵盖并拧入泵体。件 9 的外螺纹直接旋入泵体轴孔口，调整旋入量即可改变对毛毡的压紧程度。"
      ]
    }
  },
  "9-13-8": {
    "answer": {
      "credit": "知绘 · 依据习题集第 75 页图样编解",
      "checks": [
        "件 9 是 Q235 带槽圆螺母，主视画轴向全剖，端面按件 9 的 B 向画出四个径向开口槽，相邻槽相隔 90°。",
        "左段为旋入泵体的 M24 外螺纹，右端为带槽凸缘。中心留贯通的让轴孔，左端环形面压向填料 8。轴径 Φ15 只说明所穿的轴，孔须有让位间隙。原图未单标槽宽、槽深、通孔直径和总厚度，参考图保留这些结构，不把估读值作公差尺寸。"
      ],
      "image": "assets/workbook/solutions/assembly/nut.svg",
      "label": "齿轮油泵拆画与剖面参考图"
    },
    "model": "assets/workbook/solutions/assembly/nut.mesh.json",
    "modelNote": "仅展示本题指定拆画件。配合尺寸按题图标注，未注长度、倒角和局部轮廓按图估读，螺纹采用简化画法。"
  },
  "10-1-1": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-1-1.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "以 B 为原点，向右、向上为正。A(0,44)、C(66,0)、D(33,22)，E≈(39.102,31.153)，F≈(72.331,9)，G≈(72.331,44)。",
        "CD 所在直线为 2x＋3y＝132。向右上侧偏移 11 得到 EF，过 D 作垂线取 E。F 比顶边低 35，即 y＝9。",
        "按 A、B、C、D、E、F、G 的顺序闭合。用 DIST 检查 DE＝11，边 EF 与 CD 平行。"
      ]
    }
  },
  "10-1-2": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-1-2.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "以椭圆中心为 (0,0)，椭圆长轴 82、短轴 60，半轴分别为 41 和 30。两只 Ø10 孔的圆心是 (−32,0)、(32,0)。",
        "内框为 45×45，四角 R6。先取边界 x、y＝±22.5，圆角中心为 (±16.5,±16.5)。",
        "中心 Ø25 圆画粗实线，外面的 Ø30 同心圆按原题画虚线。孔中心距为 64。"
      ]
    }
  },
  "10-1-3": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-1-3.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "左侧两道半圆的圆心取 (25,0)，半径分别为 7、15。右端外圆弧和两孔的圆心取 (85,0)，两组圆心相距 60。",
        "右端外轮廓为 R25 半圆，外侧两条水平线在 y＝±25。两只完整同心圆的直径为 15 和 30。",
        "左侧开口沿 x 轴向左，内口宽 14，外层宽 30。最右点的横坐标为 110。"
      ]
    }
  },
  "10-1-4": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-1-4.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "小端圆心 (0,0)，大端圆心 (68,0)，端圆半径 15 和 26。上部 R90 弧的圆心约为 (45.243,-59.817)。",
        "上弧与两端圆内切，辅助圆半径应取 90−15＝75 和 90−26＝64，取下方交点作圆心。下边是一条同时与两圆相切的直线。",
        "小六边形给的是对边距 19，外接圆半径为 19/√3。大六边形给的是对角距 40，外接圆半径为 20。两孔都以上下两个顶点对准竖轴。"
      ]
    }
  },
  "10-2-1": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-2-1.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "外圆 Ø80、中心孔 Ø20。六个 Ø15 槽底圆的圆心在 Ø40 分度圆上，沿圆周每隔 60° 一个。",
        "以向右的槽为例，槽底圆心为 (20,0)，槽的两条边为 y＝±4。槽边和槽底圆在 x≈26.344 处相接，与外圆在 x≈39.799 处相交。",
        "保留 Ø15 圆的大弧，去掉通向外侧的小弧及槽口处的外圆段。对完整的单槽做 6 项环形阵列，槽宽都为 8。"
      ]
    }
  },
  "10-2-2": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-2-2.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "中心孔为 Ø20，齿顶圆为 Ø85。单齿圆周角为 20°，故外缘共有 18 齿。相邻齿的径向短边与长边成 90°，齿根半径约为 42.5 cos 20°＝39.94。",
        "弧槽中心线半径为 27，首槽从 30° 起，转过 35° 到 65°。两端半圆为 R3，槽宽 6，内外边界半径分别为 24 和 30。",
        "将弧槽围绕原点阵列 4 项，每次转 90°。齿形单独阵列 18 项，避免把槽数误套到齿数上。"
      ]
    }
  },
  "10-2-3": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-2-3.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "以底边中点为原点，上部外圆与内圆同心于 (0,70)，半径分别为 20 和 10。内槽下端圆心为 (0,30)，半径 5，直段宽 10。",
        "外侧右腰 R38 圆心约 (52.435,45.209)，它到上圆心的距离为 58，并通过 (24,20)。内侧 R62 圆心约 (67,43.637)，与上部 R10 圆外切且与 x＝5 的直段相切。左侧作镜像。",
        "底部宽 48、肩高 20，两角 R5。横向矩形孔宽 38、高 5，下缘距底 5。"
      ]
    }
  },
  "10-2-4": {
    "answer": {
      "image": "assets/workbook/solutions/cad/10-2-4.svg",
      "label": "尺寸与轮廓参考图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "以左边线与底边延长线的交点为原点。左边上端为 (0,30)，斜边长 70、上倾 20°，另一端约为 (65.778,53.941)。右边 x＝115，右上圆角 R8。左下斜边与底边成 30°，底部交点为 (5,0)。",
        "沿斜边从左起量 10、30、50，向板内作垂线分别量 10 和 25，得到 6 个 Ø12 圆心。内六角孔的对边距为 7，两排间距 15。",
        "小方孔中心 (60,8)，边长 12，四角 C2。右框左下角 (73,7)，外框 36×36、R5，向内等距偏移 2 得 32×32、R3。"
      ]
    }
  },
  "10-3-1": {
    "model": "assets/workbook/solutions/cad/10-3-1.mesh.json",
    "modelNote": "按题图尺寸重建。斜肋与圆柱面的交接取两实体的实际相交边。",
    "answer": {
      "image": "assets/workbook/solutions/cad/10-3-1.svg",
      "label": "组合体三视图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "两孔轴线相距 60。底板厚 12，左端 R15 并钻 Ø15 通孔，右端外径 Ø50。底板两侧取两个外圆的公外切线。",
        "右端总高 40，内孔下段 Ø25 通至底面，上端扩成 Ø38、深 20 的沉孔。阶梯线标高为 20，主视和左视中均画成虚线。",
        "斜肋宽 16，起点距大孔中心 40，肋顶高出底板 22，距底面 34。核对总长 15＋60＋25＝100。"
      ]
    }
  },
  "10-3-2": {
    "model": "assets/workbook/solutions/cad/10-3-2.mesh.json",
    "modelNote": "按题图尺寸重建，前侧凸台伸出底板 4 mm。",
    "answer": {
      "image": "assets/workbook/solutions/cad/10-3-2.svg",
      "label": "组合体三视图",
      "credit": "按教材题图与标注重绘，长度单位为 mm。",
      "checks": [
        "底板 56×28×8，四角 R5。四个 Ø5 孔排成 45×18 的矩形，以竖孔轴线为原点，孔心坐标为 (±22.5,±9)。",
        "中部圆柱外径 26、总高 35，轴向通孔 Ø16。前凸台宽 18、高 30，从竖孔中心向前伸 18。Ø10 横孔中心距底 21，与竖孔相通。",
        "两侧肋宽 6，由底板两端上升 23 至圆柱，肋顶标高为 31。左视须区分横孔的曲面交线和底板内的隐藏孔壁。"
      ]
    }
  },
  "10-4-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "总长 52 mm。左端 Ø35 滚花头长 14，两端 C3，中间 Ø25 光杆长 16，右端 M16-6h 段长 22，根部退刀槽宽 3、底径 Ø12。",
        "主轴线用 CENTER 线型，按半径作轮廓并 MIRROR。横向 Ø6 通孔的中心距左端 22，右端沿轴线开孔与它连通。以波浪线限定局部剖，HATCH 仅选实体区域，左段标网纹 0.8。"
      ],
      "label": "局部剖开与孔道",
      "image": "assets/workbook/solutions/details/10-4-1.svg"
    },
    "model": "assets/workbook/solutions/details/10-4-1.mesh.json",
    "modelNote": "轴向孔与 Ø6 横孔连通。网纹及 M16 螺纹用圆柱包络面简化。"
  },
  "10-4-2": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "主视作轴向全剖，孔座长 50、总高 35，水平孔 Ø8、轴线高 19，左口 Ø16、深 3。左端另有四个 Ø5 深 10 的盲孔，中心距为 20×23。顶面两孔 Ø5，距左端分别为 18 和 33。",
        "俯视画长 42、宽 40、四角 R5 的底板，四个 Ø5 安装孔按 30×32 孔距定位。沿俯视图 A—A 的两段位置分别取截面，合到同一侧视图中。右半剖显示 R13 座体及相通的孔道，左半保留安装耳外形。",
        "使用 XLINE 投影孔边和台阶，用 TRIM 删除相通孔间的多余交线。剖切转折位置不在 A—A 上画分隔线。"
      ],
      "label": "孔座组合剖视",
      "image": "assets/workbook/solutions/details/10-4-2.svg"
    },
    "model": "assets/workbook/solutions/details/10-4-2.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。"
  },
  "10-5-1": {
    "answer": {
      "credit": "参考图按题图比例绘制，尺寸以原题标注为准。",
      "checks": [
        "左端盖材料为 35 钢，比例 1∶1。外径 Ø90，总厚 15，轴孔由 Ø35、Ø45 和深 2 的 Ø58 止口组成。Ø80 分布圆上均布 8×Ø7 通孔，另有均布的 2×M6-7H 螺纹孔，起始角偏 22.5°。Ø55 外圆的上、下偏差为 −0.02 和 −0.05，Ø65 f7 的上、下偏差为 −0.030 和 −0.060。",
        "用 ARRAYPOLAR 分两组阵列孔，A—A 转折剖切通过轴线、光孔与螺纹孔。标出 Ø65 f7 基准轴线 A，Ø55 外圆对 A 的同轴度 Ø0.03，端面平面度 0.02。修磨面留 0.5 余量，Ra 0.8。",
        "补全技术要求，锐边倒钝，调质 HB225～285，表面发蓝。未单独标出的加工面 Ra 12.5。零件图按 1∶1 输出，螺纹按规定画法表示。"
      ],
      "label": "左端盖剖视和孔组",
      "image": "assets/workbook/solutions/details/10-5-1.svg"
    },
    "model": "assets/workbook/solutions/details/10-5-1.mesh.json",
    "modelNote": "按图中主要尺寸建模，局部圆角、倒角及未标注的尺寸作简化处理。M6 螺纹孔用底孔代替，修磨余量未计入实体。"
  },
  "10-6-1": {
    "answer": {
      "credit": "按 1∶1 装配尺寸关系示意，螺钉沿轴向剖切时保持外形。",
      "checks": [
        "按 1∶1 画螺钉紧固件连接。明细栏依次为 01 开槽圆柱头螺钉 GB/T 65—2016 M6×16，Q235A；02 薄壁件，35 钢；03 厚壁件，35 钢。每种各 1 件。",
        "零件图为 2∶1，装配用标注实值。螺钉头 Ø10、高 4、槽宽 2 深 2。薄件厚 7、通孔 Ø7，厚件厚 24，M6 有效深 12，底孔深 15。实际旋入 16−7＝9 mm，余下 3 mm 有效螺纹。",
        "相邻件的剖面线反向，螺钉沿轴线剖到时留白，光孔与杆之间各留 0.5 mm。用引线标出 01 至 03，序号对应明细栏。"
      ],
      "label": "装配剖视与件号",
      "image": "assets/workbook/solutions/details/10-6-1.svg"
    },
    "model": "assets/workbook/solutions/details/10-6-1.mesh.json",
    "modelNote": "装配关系示意。螺纹用公称圆柱面表示，间隙和倒角适当简化。"
  }
};
