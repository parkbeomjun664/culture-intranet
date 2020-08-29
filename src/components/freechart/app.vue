<template>
    <div class="container">
        
        <line-chart/>
    </div>
</template>
<script>
import LineChart from './LineChart'

export default {
    name: 'app',
    components: {
        LineChart
    },
    data(){
        return{
            data: null
        }
    }
}
</script>
<style lang="scss" scoped>

</style>