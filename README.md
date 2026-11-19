# 小提琴练习室

一个给小提琴初学者在家练琴用的网页 app（PWA）：

- **学习**：像老师一样一步步带着学，从认识琴、姿势、持弓，到空弦、读谱、运弓、换弦。每节课有讲解、图解、可播放的乐谱（能调速，可以只留钢琴伴奏）和自检清单。
- **调音器**：用麦克风识别音高，帮你调四根空弦。
- **持续音**：持续的参考音，练耳朵和音准。
- **节拍器**：拍号、细分、渐进提速。

所有练习曲都是原创的，不包含任何教材的谱子。姿势和方法以老师教的为准。

## 开发

```bash
npm install
npm run dev      # http://localhost:5173/violin-practice/
npm test
npm run build
```

推送到 `main` 后，GitHub Actions 会自动发布到 GitHub Pages。

## 加新课程

课程是数据文件：`src/lessons/units/`。新建一个单元文件，然后在 `src/lessons/index.ts` 的 `UNITS` 里加上它。
