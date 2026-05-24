<template>
  <div>
    <v-md-editor v-model="text" height="400px"></v-md-editor>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue";

const temp = ref(`
  异常指标分析报告
1. 异常指标：
   - **黄体生成素 (LH)**：
     - 检测日期：2024-08-26
     - 检测结果：0.94 IU/L
     - 参考区间（卵泡期）：2.4-12.6 IU/L
2. 初步诊断：
   根据检测结果，黄体生成素 (LH) 水平显著低于卵泡期的参考区间。这种情况可能由以下原因导致：
   - **用药因素**：某些药物，如GnRH激动剂或拮抗剂，可能抑制LH的分泌。这些药物常用于治疗子宫内膜异位症或控制排卵（参考文献：Fertility and Sterility, 2015, Vol. 103, Issue 4, p. 1051）。
   - **生活方式因素**：剧烈运动、体重减轻或饮食失调可能导致内分泌功能紊乱，从而影响LH水平（共识：American College of Sports Medicine Position Stand, 2007, p. 5）。
   - **青春期发育延迟**：在青春期前期或青春期发育延迟的儿童中，LH水平可能较低（教材：《内科学》，人民卫生出版社，第九版，第724页）。
3. 进一步确认：
   为了进一步确认可能的疾病或原因，需要收集以下信息：
   - **患者的用药史**：详细记录患者近期使用的所有药物，包括非处方药和补充剂，以评估药物对LH水平的影响。
   - **生活方式和饮食习惯**：了解患者的运动量、饮食习惯、体重变化和心理压力情况，以评估这些因素对内分泌功能的潜在影响（指南：Endocrine Society Clinical Practice Guidelines, 2013, p. 1120）。
   - **病历和既往史**：检查患者的病历和既往健康史，以识别可能影响激素水平的慢性疾病或其他健康问题（教材：《内科学》，人民卫生出版社，第九版，第724页）。
总结：LH水平的显著下降可能与药物使用、生活方式因素或青春期发育延迟有关。建议进一步调查患者的用药情况、生活习惯和发育状况，以确定具体原因并采取相应措施。
  `)
const text = ref('')

onMounted(() => {
  let i = 0;
  const type = () => {
    if (i < 100) {
      const start = 20 * i;
      const end = (i + 1) * 20;
      text.value = text.value + temp.value.slice(start, end);
      i++;
      nextTick(() => {
        setTimeout(type, 100); // 调整间隔时间以获得更好的打字机效果
      });
    }
  };
  type(); // 初始化打字机效果
});


</script>